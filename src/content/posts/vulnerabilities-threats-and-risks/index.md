---
title: "Vulnerabilities, Threats, Exploitations, and Risks"
date: "2019-01-22"
description: "As part of an effective Risk Management plan, the engineers and analysts involved with the plan need to understand the differences between threats or threat actors, vulnerabilities"
categories: ["Uncategorized"]
tags: []
draft: true
featured: false
---

As part of an effective Risk Management plan, the engineers and analysts involved with the plan need to understand the differences between threats (or threat actors), vulnerabilities, and risks -- and how the three integrate with one another.

Vulnerabilities are one of the more common topics during the risk management discussion.  But are vulnerabilities the panacea of risk management?  No.

Vulnerabilities turn into real life "*oh my I've been hacked*" moments only in certain, specific situations - specifically, vulnerabilities are situationally "bad" when the vulnerability is exploitable by the threat.  To better understand these terms, let's take a look at the *National Institute of Standards and Technology* (better known as NIST).

[NIST (SP 800-30r1), "Guide for Conducting Risk Assessments"](http://csrc.nist.gov/publications/nistpubs/800-30-rev1/sp800_30_r1.pdf), identifies the following key words, paraphrased as necessary to get to the meat of the story.

* *A **vulnerability** is a weakness in an information system ... or implementation that could be exploited by a threat source.*

* *A **threat** is any circumstance or event with the potential to adversely impact [organizations] ... through an information system ... .*

* ***Risk** is a measure of the extent to which an entity is threatened by a potential circumstance or event.  ... **risks** materialize as a result of a series of threat events, each of which takes advantage of one or more vulnerabilities.*

# Vulnerabilities

Vulnerabilities are special.  Now that someone wants to have access to your systems, the perpetrator is going to search for vulnerabilities that affect your systems.  How?  This is a much longer discussion than what is going to be explained in this post.  But I think I might be writing an applicable post soon.

The short answer is the perpetrator will search for clues about your systems.  If I drive by your storefront and notice a bunch of specific networking device shipping boxes out front, I might have just had my first steps at fingerprinting your vulnerabilities.

# Threats

The game actually starts with a threat (for the sake of this discussion, also known as a threat agent or threat actor).  Someone has to want something on your systems or to do something to your systems.  What might that be?  Glad you asked.  A few things that come to mind are:

* data (such as Personally Identifiable Information, or Protected Health Information, or Payment Card Industry information, or insider information), or
* compute facility (such as installing a bot for CPU cycles or network bandwidth, all of which may result in being part of a big DDOS botnet), or
* to disrupt your business (such as a competitor, disgruntled employee, or just a menace).

# Risks

A risk is that cross section that marries a threat and a vulnerability. That is:

```
RISK = THREAT PROBABILITY *
```

Let's take a few examples.

* If you have a point of sale system with a particular vulnerable software image, you have a **vulnerability**.  If you haven't yet installed your point of sale system, that is, if the unit remains powered off and unused, while the vulnerability still exists, the **likeliness** of exploiting that vulnerability is zero.  As a result, you have **no risk** that the vulnerabilities in that point of sale system (that remains in a box) can be exploited.
* If you have a networking device connected to the internet that has a certain **DOS vulnerability**, and you have known threat agents who want to take your systems down (**likeliness** is High), and you rely on this networking device to conduct everyday business (**impact** of going offline is High), then your risk is High and likely should be mitigated in some manner.  How?  Defense in depth, firewalls, IPS, redundancy, patching the vulnerability.

*History: originally a private WordPress draft dated 2019-01-22; migrated to this site on December 31, 2026 when the WordPress site was retired. Kept as a historical record.*
