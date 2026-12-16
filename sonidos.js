(() => {
    const v = document.querySelector("model-viewer");
    const marker = document.querySelector("a-marker");
    const q = new URLSearchParams(location.search);

    let ctx;
    let timer;
    let enabled = false;
    let next = 0;

    const b = document.createElement("button");
    b.textContent = "🔇 Activar sonido";
    b.setAttribute("aria-pressed", "false");

    document.querySelector(".controles")?.append(b);

    function tipo() {
        const modelo = q.get("modelo");
        const grado = Number(q.get("grado"));

        const rutas = [
            v?.src,
            v?.getAttribute("src"),
            document.querySelector("[gltf-model]")
                ?.getAttribute("gltf-model"),
            window.modeloExplora?.(modelo, grado),
            modelo
        ];

        for (const ruta of rutas) {
            const nombre = String(ruta || "")
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "");

            const match = nombre.match(
                /(corazon|pulmones|volcan|leon|perro|ciclo-agua)/
            );

            if (match) return match[1];
        }

        return "";
    }

    function tone(f, d, vol, delay = 0, end = f) {
        const t = ctx.currentTime + delay;
        const o = ctx.createOscillator();
        const g = ctx.createGain();

        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(end, t + d);

        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(vol, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + d);

        o.connect(g).connect(ctx.destination);

        o.start(t);
        o.stop(t + d);
    }

    function noise(d, vol, f, delay = 0) {
        const t = ctx.currentTime + delay;

        const buf = ctx.createBuffer(
            1,
            Math.ceil(ctx.sampleRate * d),
            ctx.sampleRate
        );

        const a = buf.getChannelData(0);

        for (let i = 0; i < a.length; i++) {
            a[i] = Math.random() * 2 - 1;
        }

        const o = ctx.createBufferSource();
        const g = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        o.buffer = buf;
        filter.type = "lowpass";
        filter.frequency.value = f;

        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(
            vol,
            t + Math.min(0.3, d / 3)
        );
        g.gain.exponentialRampToValueAtTime(0.001, t + d);

        o.connect(filter).connect(g).connect(ctx.destination);

        o.start(t);
    }

    function tick() {
        if (
            !enabled ||
            document.hidden ||
            window.speechSynthesis?.speaking ||
            (v && !v.loaded) ||
            (v && v.availableAnimations?.length && v.paused) ||
            (marker && !marker.object3D?.visible) ||
            ctx.currentTime < next
        ) return;

        switch (tipo()) {

            case "corazon":
                tone(100, 0.15, 0.25);
                tone(75, 0.12, 0.20, 0.22);
                next = ctx.currentTime + 0.85;
                break;

            case "pulmones":
                noise(1.5, 0.16, 1200);
                noise(1.7, 0.10, 650, 1.6);
                next = ctx.currentTime + 3.5;
                break;

            case "volcan":
                noise(2, 0.22, 180);
                next = ctx.currentTime + 2;
                break;

            case "ciclo-agua":
                noise(2, 0.12, 3500);
                next = ctx.currentTime + 2;
                break;

            case "perro":
                tone(190, 0.22, 0.10, 0, 85);
                noise(0.2, 0.20, 900);
                next = ctx.currentTime + 1.5;
                break;

            case "leon":
                tone(85, 0.9, 0.13, 0, 45);
                noise(0.9, 0.20, 400);
                next = ctx.currentTime + 2;
                break;
        }
    }

    b.onclick = async () => {

        if (enabled) {

            enabled = false;
            clearInterval(timer);
            await ctx.suspend();

            b.textContent = "🔇 Activar sonido";

        } else {

            if (!tipo()) {
                alert("Este modelo no tiene efecto sonoro.");
                return;
            }

            try {

                ctx ??= new (
                    window.AudioContext ||
                    window.webkitAudioContext
                )();

                await ctx.resume();

                enabled = true;
                next = 0;

                timer = setInterval(tick, 100);

                b.textContent = "🔊 Silenciar sonido";

                tick();

            } catch (e) {

                alert("Sonido no disponible.");
                console.error(e);

            }
        }

        b.setAttribute(
            "aria-pressed",
            String(enabled)
        );
    };

    window.addEventListener("pagehide", () => {
        clearInterval(timer);
        ctx?.close();
    });

})();