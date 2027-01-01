---
title: "Cloud based PBX"
date: "2019-01-22"
description: "So as some of you know, I'm working on creating a cloud based PBX. Why? Right -- Ring Central, Digium, XO and others do this for money hmm, might I be able to tap into this stream?"
categories: ["Uncategorized"]
tags: []
draft: true
featured: false
---

So as some of you know, I'm working on creating a cloud based PBX.  Why?  Right -- Ring Central, Digium, XO and others do this for money (hmm, might I be able to tap into this stream?), and pbxes.com does a starter package for free (sweet!  and, I might add, if you are new to PBX work, start with pbxes.com -- very good product).

Anyway, back to the story.  I'm working on creating a cloud based PBX.  Why?  Right, for money -- but a different color of money.  In this case, I'm doing this to help a number of social services organizations save money.  I bought the cloud servers, and I'm investigating several different free pbx solutions.

So what are the requirements?

* "Off the shelf" -- That is, as off the shelf as possible.  Why?  Because I wish to simply host the solution.  I don't want to do a lot of development to make this happen.  Even further, security is a real issue (considering my background in penetration testing and security, it is even more important), so I don't wish to home brew a solution.  It would be much more efficient -- time/schedule wise, initial investment, security, and maintenance -- to find something off the shelf, or at least as off the shelf as possible.
* "Free" -- or at least very inexpensive.  Why?  Since this is not a money making endeavor, I would like to make this as inexpensively as possible.  Even more, for the purposes of training and helping other people get involved with phone systems, free is good.  If you were reading this blog and my first statements were, "Find your visa or mastercard," I'd have lost the purpose of the exercise!
* "Scalable" -- can host several organizations on the same computer.  Why?  Because that way I can buy a single cluster of servers and offer the phone system to many different organizations without increasing my personal cost for each of those organizations (yes, I'm expecting to do this for free to the organizations).
* "Easy to maintain" -- and to use.  Why?  Let's face it, maintenance is a real issue for any system.  Also, complex systems are just that -- complex.   Complexity is just darned not good.  I don't want to build my life around the phone system.  I'm doing this for training, and for helping non profits.  I'm not doing this to make my life hard... I'm doing this to make life for others easy.
* "Reliable" -- that is, reasonable uptime.  Why?  Because service organizations need to have access to other organizations, and those people who need help need to be able to reach those organizations.  If the phone system goes down at a gas station, well, no real big deal other than monetary impact -- you can't make a sale.  But if the phone system goes down at a crisis hotline, a suicidal individual may not be able to reach the help they need.  Reliability and uptime is important.

Okay, that is a good functional requirements list start.  We have just a few basic requirements for our PBX system: (1) off the shelf, (2) free, (3) scalable, (4) easy, and (5) reliable.

Let's see how we can identify some of what this all means in a reasonable, implementable way.

* Free means just that -- free.  Let's look for a system that is free.
* Multi tenant.  From Scalable.  One thing is we'd like to have a PBX where more than one organization can share a single instance of the PBX.  This is known as "multi tenancy" in the PBX world.  So we'll look for a system that is multi tenant.
* Distributed.  From Scalable.  Another part of scalability is, can we use several proxied servers to provide the comprehensive solution?  For example, can we put an haproxy front end to our system?
* (subjective) Easy.  Unfortunately, this is going to take some review and testing, and is going to be quite subjective.  How do you test easy?  You don't.
* GUI.  Easy might mean a GUI.  GUIs are always nice to have.  Let's look for a system that has a GUI available.  Sure, a GUI is not required, but it doesn't really seem to be a bad thing, and it is a good place to start.
* haproxy support.  From Reliable.  One way to increase reliability is clustering.  We'll look for a system that offers clustered services.
* Base installation other than ISO.  Okay this is kind of a "new" requirement after initial investigation, but it also contributes to scalability and easy to use.  It turns out some PBX solutions are installed only through an ISO, while others offer ISO as well as yum/etc installation.  In this specific use case, we'll be looking for a layered PBX installation, instead of a PBX in an ISO solution.  Why?  With regard to scalability, this will allow a little more ease at managing the scaling.  For example, in my particular case, my online servers are limited to certain Linux installation distributions.  I am able to do anything I want after installation, but the base installation has to be from one of their authorized distributions.

So let's get down to some choices.  We'll set this up in a table for easier sorting.  And in this, we'll retain just one copy of the table.

The first thing that you'll notice when you start searching for PBX software is ... everyone has a different solution!  I mean, as I started the search, it was overwhelming to see just how many different options there are.

Of course, being an engineer, I wanted to look at all the solutions, and maybe even gather together a group of folks who would be interested in brewing yet another solution.  But wait, my PBX exercise isn't about growing a PBX, it is about providing a service.  Taking a few steps back, let's just look at what is available.

I had to make a difficult decision to limit the number of different PBX solutions that I was going to examine.  At the turn of the century (gosh, it sure makes it sound a long time ago when written like that!), I was working at a telecom manufacturing company.  My job included

I remember when I first looked at PBXes back "at the turn of the century", , there seemed to be one main solution folks looked at -- Asterisk PBX.  We'll start there.

[Cloud based PBX review](https://docs.google.com/spreadsheets/d/1ZdfKV7HqFY9LC_qrPR-XX7d3BbcxJtMZLXrxWxUQyr4/edit?usp=sharing)

*History: originally a private WordPress draft dated 2019-01-22; migrated to this site on December 31, 2026 when the WordPress site was retired. Kept as a historical record.*
