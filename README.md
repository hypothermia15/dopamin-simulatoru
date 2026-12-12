> [!TIP]
> **Sitede:** [miracbarisusta.com/dopamin-simulatoru](https://miracbarisusta.com/dopamin-simulatoru/) · **GitHub Pages (en güncel sürüm):** [**Simülatörü ve Atlası Aç →**](https://hypothermia15.github.io/dopamin-simulatoru/) · **Yan Yana Karşılaştırma:** [9 Hazır Deney →](https://hypothermia15.github.io/dopamin-simulatoru/karsilastir.html) · **Tüm 29 Rehber:** [GitHub Ana Sayfa](https://github.com/hypothermia15#rehberler)

# Dopamin Simülatörü — Nörobiyoloji ve Klinik Atlası (v4.0 TR)

[![Dopamin Simülatörü](og-image.png)](https://miracbarisusta.com/dopamin-simulatoru/)

> Bu depo, Stefano Caronia'nın [Dopamine Simulator](https://github.com/stefanocaronia/dopamine-simulator) çalışmasının (v3.8, MIT) Doç. Dr. Miraç Barış Usta tarafından genişletilmiş Türkçe **Nörobiyoloji ve Klinik Atlası** uyarlamasıdır. Özgün model fiziği, 11 dil sözlüğü ve `162/162` birim testi eksiksiz korunmuştur. Neyin değiştiği: [UYARLAMA.md](UYARLAMA.md).

## Türkçe Atlas Katmanında Neler Var?

- **1 Tıkla 6 Canlı Öğretim Senaryosu:** *DEHB · Sıkıcı Ödev*, *DEHB + Metilfenidat (DAT1)*, *Uyku Borcu + Kafein Maskesi*, *Kolay Ödüller & D2 Toleransı*, *Aripiprazol Kısmi Agonizm* ve *Otoreseptör Freni* tuval üstünden tek tıkla başlatılır.
- **4 Anatomik Dopamin Yolağı & Yaşam Boyu Olgunlaşma Ekseni:** Mezolimbik, Mezokortikal, Nigrostriatal ve Tuberoinfundibuler yolaklar + `5–100` yaş 5 dönemlik olgunlaşma şeridi.
- **6 Klinik & Seminer Vaka Senaryosu:** Poliklinik ve asistan eğitimine yönelik 6 vaka; her vakadan tek tıkla ilgili sinaptik düzeneği canlı simülatörde açma köprüsü.
- **Yan Yana Eşleştirilmiş Karşılaştırma (`karsilastir.html`):** Aynı seed ile 9 hazır karşılaştırma ve son 10 saniyelik canlı Δ tablosu.
- **26 PubMed-Doğrulanmış DOI Kaynakça, `/` Anlık Arama & Açık/Sepya/Koyu Okuma Teması:** Tümü çevrimdışı PWA (`sw.js`) ve sıfır kişisel veri kaydıyla çalışır.

> *Aşağıdaki metin özgün İngilizce README'dir.*

---

# Dopamine Simulator

An interactive, educational simulation of a dopamine synapse. Watch dopamine get released, bind its receptors, get pulled back, recycled or destroyed, and see how a neurotypical and an ADHD synapse differ. Then play with sleep, caffeine, medication, exercise, easy rewards and substances.

**Try it:** https://stefanocaronia.github.io/dopamine-simulator/

![The simulation: dopamine neuron, synaptic cleft, receiving neurons, live explanations](docs/screenshots/simulation.png)

## What you can do
- Switch brain (neurotypical or ADHD), age, stimulus and time scale
- In kids mode, pick an activity instead of a number: a hard and boring task, video and streaming, a deadline coming up, a video game, a strong interest — and see which ones switch on an ADHD brain without medication
- Interventions: caffeine, ADHD medication, exercise, sleep
- Addictions: easy rewards (scrolling, gaming, gambling…), nicotine, cannabis, alcohol, cocaine, each with its after-effect and its cost in receptors
- Watch the neurons fire: a tonic pacemaker and phasic bursts travel down the axon, light up the terminal and release dopamine in packets; the receiving neurons fire only when a cortical input arrives while dopamine has made them receptive
- Read what is happening: live state cards under the canvas and a tooltip on every element
- Two more pages: **How it works** (short sections, infographics, glossary) and **Model vs reality** (what is simplified and why)
- Simplified view (◐ in the header, or `?simple=1` in a shared link): the same model without acronyms, for someone who knows no chemistry
- Kids mode (🧒 in the header, or `?kid=1` in a shared link): no substances, kid-friendly examples, age starting at 12
- Eleven languages, remembered settings, no account, no tracking

## Run it locally
Open `index.html` in a browser, or serve the folder with any static server:

```bash
python -m http.server 8080
```

No build step, no dependencies: plain HTML, CSS and JavaScript.

## A teaching model, not a quantitative one
Every number is chosen to be visible, not measured. What the model does and what the literature says, element by element, is in the app under *Model vs reality* and, with references, in [docs/fedelta-biologica.md](docs/fedelta-biologica.md) (Italian). Corrections from biologists are welcome: open an issue.

## Contributing
[docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) covers the architecture, the model parameters, how to test, how to add a language and what is still open. Italian is the source language; the other ten are machine-assisted translations and native review is welcome.

## License
[MIT](LICENSE) © 2026 Stefano Caronia. Use it, modify it, embed it: just keep the copyright notice.

Üst lisans (özgün yazılım, MIT): [LICENSE](LICENSE); Türkçe uyarlama içeriğinin telif bildirimi: [NOTICE.md](NOTICE.md).

## Development notes

Developed with the help of AI coding agents. Everything is designed, reviewed and tested by the project's human maintainer.

**We encourage everyone to use AI for their own purposes.**  
The means of production should belong to the people.  
Fight corporate control of technology, not our right to use it.
