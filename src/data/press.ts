export interface PressItem {
  outlet: string;
  title: string;
  url: string;
}

/**
 * Third-party press coverage, keyed by product name (or company name for
 * companies without a product list). Every link was checked to load and to
 * be about that product. Add new coverage here; the pages pick it up.
 */
export const press: Record<string, PressItem[]> = {
  "Mastering": [
    { outlet: "MusicRadar", title: "LANDR promises drag 'n' drop instant online mastering", url: "https://www.musicradar.com/news/tech/landr-promises-drag-n-drop-instant-online-mastering-600932" },
    { outlet: "Vice", title: "Meet LANDR: A Service That Masters Your Tracks Instantly", url: "https://www.vice.com/en/article/meet-landr-a-service-that-masters-your-tracks-instantly/" },
    { outlet: "Billboard", title: "Auto-Mastering Startup Landr Claims Big Savings for Customers", url: "https://www.billboard.com/pro/landr-mastering-savings-customers/" },
    { outlet: "XLR8R", title: "Review: LANDR", url: "https://xlr8r.com/gear/review-landr/" },
  ],
  "Mastering Plugin Pro": [
    { outlet: "Sound On Sound", title: "LANDR Mastering Plugin", url: "https://www.soundonsound.com/reviews/landr-mastering-plugin" },
    { outlet: "MusicRadar", title: "LANDR Mastering Plugin review", url: "https://www.musicradar.com/reviews/landr-mastering-plugin-review" },
    { outlet: "Mix", title: "LANDR Mastering Plug-in – A Mix Real-World Review", url: "https://www.mixonline.com/technology/landr-mastering-plug-in-a-mix-real-world-review" },
    { outlet: "CDM Create Digital Music", title: "LANDR, AI-powered mastering, all grown-up: plug-in test", url: "https://cdm.link/landr-ai-test/" },
  ],
  "Mobile App": [
    { outlet: "MusicTech", title: "LANDR launches \"first-ever\" mobile app combining AI mastering, unlimited distribution, and collaborative tools", url: "https://musictech.com/news/gear/landr-mobile-app-ai/" },
    { outlet: "Production Expert", title: "LANDR Apps - Tested", url: "https://www.production-expert.com/production-expert-1/landr-apps-tested" },
  ],
  "Collaboration": [
    { outlet: "Engadget", title: "LANDR Sessions is a video chat app and streaming plugin for your DAW", url: "https://www.engadget.com/landr-sessions-172743687.html" },
    { outlet: "MusicRadar", title: "LANDR Sessions offers video chat and high-quality DAW audio streaming for musicians", url: "https://www.musicradar.com/news/landr-sessions-offers-video-chat-and-high-quality-daw-audio-streaming-for-musicians" },
    { outlet: "Gearnews", title: "LANDR Sessions: collaborate online over video chat and streaming in any DAW", url: "https://www.gearnews.com/landr-sessions-collaborate-online-over-video-chat-and-streaming-in-any-daw/" },
    { outlet: "Production Expert", title: "If You Think LANDR Is Just For Mastering Then Read This", url: "https://www.production-expert.com/production-expert-1/if-your-think-landr-is-just-for-mastering-then-read-this" },
  ],
  "ReHance": [
    { outlet: "Recording Magazine", title: "LANDR: An all-in-one music ecosystem", url: "https://www.recordingmag.com/landr-an-all-in-one-music-ecosystem/" },
  ],
  "Vocal Plugin Bundle": [
    { outlet: "Recording Magazine", title: "LANDR: An all-in-one music ecosystem", url: "https://www.recordingmag.com/landr-an-all-in-one-music-ecosystem/" },
  ],
  "Stems": [
    { outlet: "Sound On Sound", title: "Split mixed tracks with LANDR Stems", url: "https://www.soundonsound.com/news/split-mixed-tracks-landr-stems" },
    { outlet: "MusicRadar", title: "I tested 11 of the best stem separation tools – and you might already have the winner in your DAW", url: "https://www.musicradar.com/music-tech/i-tested-11-of-the-best-stem-separation-tools-and-you-might-already-have-the-winner-in-your-daw" },
    { outlet: "MusicTech", title: "I tested 9 of the best stem separation tools", url: "https://musictech.com/guides/buyers-guide/best-stem-separation-tools/" },
  ],
  "Sampler": [
    { outlet: "Sound On Sound", title: "LANDR Sampler plug-in released", url: "https://www.soundonsound.com/news/landr-sampler-plug-released" },
    { outlet: "MusicTech", title: "LANDR Sampler uses AI to organise your sample library – could this be a godsend for producers?", url: "https://musictech.com/news/gear/landr-sampler/" },
    { outlet: "KVR Audio", title: "LANDR releases LANDR Sampler", url: "https://www.kvraudio.com/news/landr-releases-landr-sampler-63740" },
    { outlet: "MusicRadar", title: "10 of the best sampler plugins in 2025", url: "https://www.musicradar.com/music-tech/its-a-stupendously-powerful-tool-10-of-the-best-sampler-plugins-in-2025" },
  ],
  "Chromatic": [
    { outlet: "MusicRadar", title: "LANDR launches Chromatic, a new ‘streaming instrument’ that lets you play loops, hooks and one-shots", url: "https://www.musicradar.com/news/landr-chromatic-play-loops-samples" },
    { outlet: "Engadget", title: "LANDR’s Chromatic lets you make music with artist-generated loops", url: "https://www.engadget.com/landrs-chromatic-lets-you-create-using-artist-generated-loops-140038379.html" },
    { outlet: "Gearnews", title: "LANDR promises instant inspiration and limitless creativity with Chromatic", url: "https://www.gearnews.com/landr-promise-instant-inspiration-and-limitless-creativity-with-chromatic/" },
    { outlet: "Sonicstate", title: "Chromatic - Artist-Driven Streaming Instrument", url: "https://sonicstate.com/news/2021/12/03/an-artist-driven-streaming-instrument/" },
  ],
  "Blueprints": [
    { outlet: "MusicRadar", title: "LANDR announces new “ethical” AI music-making assistants for songwriting and production", url: "https://www.musicradar.com/music-tech/software-apps/a-seamless-start-to-finish-creative-workflow-landr-announces-new-ethical-ai-music-making-assistants-for-songwriting-and-production-but-will-using-them-leave-you-feeling-empty-inside" },
    { outlet: "MusicTech", title: "LANDR Blueprints and Layers are AI co-production tools", url: "https://musictech.com/news/gear/landr-blueprints-layers-ai-tools/" },
    { outlet: "Sound On Sound", title: "Blueprints & Layers from LANDR", url: "https://www.soundonsound.com/news/blueprints-layers-landr" },
    { outlet: "Gearnews", title: "LANDR Blueprints & Layers: When AI Provides Ideas and Collaborates - is it Ethical?", url: "https://www.gearnews.com/landr-blueprints-layers-tech-studio/" },
  ],
  "Layers": [
    { outlet: "MusicTech", title: "LANDR Blueprints and Layers are AI co-production tools", url: "https://musictech.com/news/gear/landr-blueprints-layers-ai-tools/" },
    { outlet: "Sound On Sound", title: "Blueprints & Layers from LANDR", url: "https://www.soundonsound.com/news/blueprints-layers-landr" },
    { outlet: "Gearnews", title: "LANDR Blueprints & Layers: When AI Provides Ideas and Collaborates - is it Ethical?", url: "https://www.gearnews.com/landr-blueprints-layers-tech-studio/" },
    { outlet: "We Rave You", title: "What Is LANDR Layers? Full Breakdown of the AI Stem Generator by LANDR", url: "https://weraveyou.com/2026/03/what-is-landr-layers-full-breakdown-of-the-ai-stem-generator-by-landr/" },
  ],
  "Composer": [
    { outlet: "Sound On Sound", title: "LANDR reveal Composer plug-in", url: "https://www.soundonsound.com/news/landr-reveal-composer-plug" },
    { outlet: "MusicRadar", title: "LANDR's AI-powered Composer plugin will instantly generate chord progressions, basslines, melodies and harmonies", url: "https://www.musicradar.com/music-tech/software-apps/no-music-theory-no-problem-landrs-ai-powered-composer-plugin-will-instantly-generate-chord-progressions-basslines-melodies-and-harmonies-for-you" },
    { outlet: "Gearnews", title: "LANDR Composer is a new AI-assisted Arrangement Tool", url: "https://www.gearnews.com/landr-composer-studio/" },
    { outlet: "Audiofanzine", title: "Landr s’offre Orb Plugins et dévoile Landr Composer", url: "https://fr.audiofanzine.com/logiciel-arrangeur/mixgenius/landr-composer/news/a.play,n.74509.html" },
  ],
  "FX Suite": [
    { outlet: "MusicRadar", title: "LANDR’s one-knob multi-effect plugins promise “a great-sounding mix fast”", url: "https://www.musicradar.com/news/landr-fx-one-knob-mixing-plugins" },
    { outlet: "Gearnews", title: "LANDR FX Suite: 5 essential multi-effects plug-ins, 5 knobs", url: "https://www.gearnews.com/landr-fx-suite-5-essential-multi-effects-plug-ins-5-knobs/" },
  ],
  "LANDR Studio": [
    { outlet: "Engadget", title: "LANDR Studio has everything you need to make and release music (except a DAW)", url: "https://www.engadget.com/landr-studio-subscription-everything-you-need-to-make-and-release-music-143835793.html" },
    { outlet: "MusicTech", title: "LANDR Studio is here – will it revolutionise the online space for producers?", url: "https://musictech.com/news/gear/landr-studio-subscription-plugins-music-distribution/" },
    { outlet: "Sound On Sound", title: "LANDR Studio announced", url: "https://www.soundonsound.com/news/landr-studio-announced" },
    { outlet: "Production Expert", title: "We Check Out LANDR Studio Pro", url: "https://www.production-expert.com/production-expert-1/we-check-out-landr-studio-pro" },
    { outlet: "Mix", title: "LANDR Studio Rebrand Offers New Tools for Subscribers", url: "https://www.mixonline.com/news/featured/landr-studio-rebrand-offers-new-tools-for-subscribers" },
  ],
  "LANDR Network": [
    { outlet: "Music Business Worldwide", title: "LANDR launches Pro Network, a business management and digital marketplace platform", url: "https://www.musicbusinessworldwide.com/landr-launches-the-landr-pro-network/" },
    { outlet: "Music Ally", title: "Landr’s latest expansion is ‘Pro Network’ digital marketplace", url: "https://musically.com/2020/07/01/landrs-latest-expansion-is-pro-network-digital-marketplace/" },
  ],
  "VocAlign 7": [
    { outlet: "Attack Magazine", title: "Synchro Arts VocAlign 7 Pro Review: Come Together", url: "https://www.attackmagazine.com/reviews/gear-software/synchro-arts-vocalign-7-pro-review-come-together/" },
    { outlet: "MusicTech", title: "VocAlign 7: Syncing vocals has never been easier", url: "https://musictech.com/features/vocalign-7/" },
    { outlet: "Production Expert", title: "VocAlign 7: New Multi-Track Workspace And SmartPitch Tested", url: "https://www.production-expert.com/production-expert-1/vocalign-7-new-multi-track-workspace-and-smartpitch-tested" },
    { outlet: "Gearnews", title: "Synchro Arts VocAlign 7: A Completely New Multi-Track Workflow for Vocal Alignment", url: "https://www.gearnews.com/synchro-arts-vocalign-7-studio/" },
  ],
  "Revoice Pro 5": [
    { outlet: "Sound On Sound", title: "Synchro Arts Revoice Pro 5", url: "https://www.soundonsound.com/reviews/synchro-arts-revoice-pro-5" },
    { outlet: "MusicRadar", title: "Synchro Arts' Revoice Pro 5 promises to make complex vocal editing easy", url: "https://www.musicradar.com/news/synchro-arts-revoice-pro-5" },
    { outlet: "Production Expert", title: "Synchro Arts Revoice Pro 5 Released", url: "https://www.production-expert.com/production-expert-1/synchro-arts-revoice-pro-5-released" },
    { outlet: "Sound On Sound", title: "Synchro Arts unveil Revoice Pro 5", url: "https://www.soundonsound.com/news/synchro-arts-unveil-revoice-pro-5" },
  ],
  "RePitch 2": [
    { outlet: "Production Expert", title: "RePitch 2 - Do The New Features Improve Real-World Vocal Editing?", url: "https://www.production-expert.com/production-expert-1/synchroarts-repitch-2-do-the-new-features-improve-real-world-vocal-editing" },
    { outlet: "Sound On Sound", title: "Synchro Arts release RePitch 2", url: "https://www.soundonsound.com/news/synchro-arts-release-repitch-2" },
    { outlet: "Gearnews", title: "Synchro Arts RePitch 2 adds Intuitive Transient Detection", url: "https://www.gearnews.com/synchro-arts-repitch-studio/" },
  ],
  "VocAlign 6": [
    { outlet: "Sound On Sound", title: "Synchro Arts VocAlign Pro 6", url: "https://www.soundonsound.com/reviews/synchro-arts-vocalign-pro-6" },
    { outlet: "Gearnews", title: "Synchro Arts VocAlign: A new Standard in Vocal Correction?", url: "https://www.gearnews.com/synchro-arts-vocalign/" },
    { outlet: "Sound On Sound", title: "Synchro Arts VocAlign 6 has arrived", url: "https://www.soundonsound.com/news/synchro-arts-vocalign-6-has-arrived" },
  ],
  "Reason 14": [
    { outlet: "MusicTech", title: "Reason 14, as reviewed by a Cubase user: \"Bells and whistles aren't always everything\"", url: "https://musictech.com/reviews/digital-audio-workstations/reason-14-review/" },
    { outlet: "Sound On Sound", title: "Reason 14 now available", url: "https://www.soundonsound.com/news/reason-14-now-available" },
    { outlet: "Production Expert", title: "Reason 14 Released With New Track Workflow and RV-9 Reverb", url: "https://www.production-expert.com/production-expert-1/reason-14-released-with-new-track-workflow-and-rv-9-reverb" },
    { outlet: "CDM Create Digital Music", title: "Reason 14 arrives: Dark Mode, better Track workflow, RV-9 reverb, more", url: "https://cdm.link/reason-14/" },
  ],
  "Reason Rack": [
    { outlet: "MusicRadar", title: "Reason Studios Reason 11 review", url: "https://www.musicradar.com/reviews/reason-studios-reason-11" },
    { outlet: "Sound On Sound", title: "Reason 11", url: "https://www.soundonsound.com/reviews/reason-11" },
    { outlet: "CDM Create Digital Music", title: "Reason 11: tons of new devices, features, and now it's a plug-in, too", url: "https://cdm.link/reason-11-new-plugin/" },
    { outlet: "MusicRadar", title: "Reason 11.2 is here, and the Reason Rack Plugin can now send MIDI Out to your DAW", url: "https://www.musicradar.com/news/reason-112-is-here-and-the-reason-rack-plugin-can-now-send-midi-out-to-your-daw" },
  ],
};

export const pressFor = (name: string): PressItem[] => press[name] ?? [];
