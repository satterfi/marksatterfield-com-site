---
title: "Davinci Resolve - voice options"
date: "2023-01-07"
description: "Davinci Resolve bills itselfhttps://www.blackmagicdesign.com/products/davinciresolve as \"the world\u2019s only solution that combines editing, color correction, visual effects, motion g"
categories: ["Uncategorized"]
tags: []
draft: true
featured: false
---

Davinci Resolve [bills itself](https://www.blackmagicdesign.com/products/davinciresolve) as "the world’s only solution that combines editing, color correction, visual effects, motion graphics and audio post production all in one software tool! Its elegant, modern interface is fast to learn and easy for new users, yet powerful for professionals". And truly, it might be. I'm not a professional videographer -- yet -- so I'll have to leave that promise to the professionals!

That said, Davinci is currently my "go-to" when it comes to creating videos. In the last ten years or so, I've used a number of different open source and free platforms, and what I figured out is that the [perfect is the enemy of the good](https://en.wikipedia.org/wiki/Perfect_is_the_enemy_of_good) enough. I could either spend a lot of time figuring out the "best" video editor, or I could spend my time creating videos. I'm choosing to do the second, creating videos.

## Audio & dialog

One of the cornerstones of good enough video is good audio, and one of the cornerstones of good audio normally includes good dialog. Getting good enough audio in a studio is probably easy (hey, I'm not a professional, so I can only expect this be the case!), but I'm not recording my clips in a studio. I'm recording

* in my garage working on my car, or
* on the water paddling my canoe, or
* at a concert with a lot of background music that I'll have to mask to avoid getting a copywrite takedown, or
* with friends and family at a park, with audio at different levels because the microphone is at different distances from the different speakers

As you can see there is a lot going on when it comes to audio and dialog, and a lot of repairs that will have to be emplaced.

With all that said, let's get started!

### Converting stereo to mono

If you've recorded the video on a phone, likeliness is that the audio is recorded in stereo. In most cases, the stereo effect of a dialog is distracting on playback, and causes the listener to hear differences between the channels. The problem is, the phone placement creates a stereo phantom effect that really doesn't provide context during playback. Even more, when it comes to fixing the audio in a tool like Davinci, stereo complicates the issue. There is generally no good reason and no benefit to having dialog from a phone exist in stereo.

That all said, let's get rid of the stereo artifacts. They just serve no real purpose in most situations.

### Loudness normalization

Approach -14 LUFs for YouTube

https://www.youtube.com/watch?v=Rp-6F8SWFSY

### Peak normalization

Don't put Peak over 0dB -- or else distortion

Don't use "normalize to "Sample peak program" -- don't do this... it is just a volume up and down control

Instead... go to Fairlight

... open Mixer and Meters

See Integrated and True Peak meters...

Go to settings (bottom right), Fairlight, and Target Level -14. This sets up the Blue Yellow Red color gradients

Bounce out a new track.

Analyze loudness ITU 1770-4 ...

Look at True Peak & LUF... target -1.5 & -14

See Compound Meters & Loudness Meters... choose the three dot menu

Select Lock metering to transport... this resets when spinning

Change absolute Scale --select

Change 1770-4 select

THen... play through. You have to play through cannot fast forward

This gives true peak and LUF readings

True peak ... absolute fter coversion to analog

True Peak -1.5 .... Integrated -14

Colors.... Blue .. below. Yellow good pretty close. Red bad.

Mix for youtube

... compression. Reduces dynamic range. Go to Dyamics and double click. Compressor in the middle... use on most of tracks.

Gain volume through fader. Push up or down for track, same as make u p in dynamics

Limiter... ceiling at -2. Go to mixer, hit plus, dynamic fiarlight, limiter

To threshold set -2, set Input Gain to push up, to get closer to LUF -14

If you see it crossing Blue LIne, then is too hot.

Use limiter on everything in YouTube

Another way to see loudness..

push automation button, makes Bus track available. Drag Bus 1 down , click Loudness HIstory, and Integrated. It will draw loudness history

*History: originally a private WordPress draft dated 2023-01-07; migrated to this site on December 31, 2026 when the WordPress site was retired. Kept as a historical record.*
