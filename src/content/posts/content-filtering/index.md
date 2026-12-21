---
title: "My site is blocked! Unlock URL access with content filtering companies"
date: "2019-01-05"
updated: "2024-04-25"
description: "Content filtering categorize domains based on reputation.  Many companies block domains based on those filters.  This article will show you how to register your domains so that they are not inadvertently blocked."
categories: ["Computer security","Technology & business"]
tags: ["bluecoat","computer security","content filtering","content interception","forcepoint","interception","known good","traffic","unknown","webpulse","websense"]
image: "./pixabay-forbidden-shield-107860-1920.jpg"
imageAlt: ""
draft: false
featured: false
---

Content Filtering companies have gained quite a bit of traction in the Computer Network Defense (CND) industry. The goal of content filtering is to attempt to stem the carnage that malicious sites can wreak on unsuspecting individuals and companies by blocking access to malware and other forms of ransomware. 

The filtering engines work by way of proxying requests between the end user and the destination site.  They are performing a “man in the middle” attack between the user and the destination by a number of different ways such as DNS cache poisoning (Cisco’s Umbrella), and content interception (Symantec’s Bluecoat). Filtering engines use a combination of human control and machine learning to differentiate safe sites from malicious sites.  Even more than static understanding of sites, filtering engines can identify when a safe site is hijacked and will block traffic when that known safe site is compromised. 

Identifying safe sites is not precise nor exact — the task is all a best effort. The beginning of the best effort is listing your site in the filtering engines. If you don’t have your site listed as “safe” by the content filter company, you will likely be blocked!

Table Of Contents

1.  [1\. Goals of the bad guy](#1-goals-of-the-bad-guy)
2.  [2\. Content Filter sites to consider](#2-content-filter-sites-to-consider)
    *   [Netskope](#netskope)
    
    *   [Virus Total](#virus-total)
    
    *   [Symantec Bluecoat WebPulse](#symantec-bluecoat-webpulse)
    
    *   [FortiGuard](#fortiguard)
    
    *   [Norton SafeWeb](#norton-safeweb)
    
    *   [Cymon Open Threat Intelligence](#cymon-open-threat-intelligence)
    
    *   [Talos real time check](#talos-real-time-check)
    
    *   [Site checker](#site-checker)
    
    *   [McAfee TrustedSource](#mcafee-trustedsource)
    
    *   [BrightCloud Threat Intelligence](#brightcloud-threat-intelligence)
    
    *   [TrendMicro Site Safety Checker](#trendmicro-site-safety-checker)
    
    *   [Cyren URL Category Check](#cyren-url-category-check)
    
    *   [Palo Alto Test a Site](#palo-alto-test-a-site)
    
    *   [zVelo Web Categorization](#zvelo-web-categorization)
    
    *   [Barracuda](#barracuda)
3.  [3\. References](#3-references)

## 1\. Goals of the bad guy

![Bad cyber guy](./pixabay-bad-cyber-man-160316-640.png)

Bad cyber guy!

To understand the goals of the bad guy, and more importantly why your site might be blocked by a content filtering service, consider this: The goal of having a web site is to have folks be able to visit the site. At the same time, the goal of bad guys is also to have visitors land on their sites.

Now that we understand the simple goal, why are these “man in the middle” attacks being performed by the good guy? The reason is fairly straight forward: Content filters are a technical control to prevent employees from inadvertently clicking on “bad” links.

In the case of content filtering, the goal is to prevent or at least reduce the opportunity of an unaware user landing on the malicious web site, and at the same time allow traffic to “known good” sites. This is where your site comes in.

Be sure to submit your site for review to as many of the content filtering and reputation sites as you can identify.  Many companies that deploy proxy content filter systems will deny access to sites that have no reputation, and this will prevent potential users of your site from even accessing your site in the first place.

## 2\. Content Filter sites to consider

Consider submitting your site to at least the following content filter companies. Where necessary, the links point back to the reputation for [marksatterfield.com](https://www.marksatterfield.com/) . This way you have an idea of what to expect when you submit your site to the filtering engine.

### Netskope

Netskope is particularly troublesome, there is no access to URL recategorization unless one is a Netskope customer.

[https://www.netskope.com/url-lookup](https://www.netskope.com/url-lookup)

### Virus Total

*   [https://www.virustotal.com/#/url/ec7c3d5b054a569a372231082379a08cde2bfbe798c0047ce783254bb7ceb2cc](https://www.virustotal.com/#/url/ec7c3d5b054a569a372231082379a08cde2bfbe798c0047ce783254bb7ceb2cc)

### Symantec Bluecoat WebPulse

*   [https://sitereview.bluecoat.com/#/lookup-result/marksatterfield.com](https://sitereview.bluecoat.com/#/lookup-result/marksatterfield.com)

### FortiGuard

*   [https://fortiguard.com/webfilter?q=marksatterfield.com](https://fortiguard.com/webfilter?q=marksatterfield.com)

### Norton SafeWeb

*   [https://safeweb.norton.com/report/show?url=Marksatterfield.com](https://safeweb.norton.com/report/show?url=Marksatterfield.com)

### Cymon Open Threat Intelligence

*   [http://desenmascara.me/consulta/65846d15e08c943b9076455d50f52380](http://desenmascara.me/consulta/65846d15e08c943b9076455d50f52380)

### Talos real time check

*   [https://talosintelligence.com/reputation\_center/lookup?search=marksatterfield.com](https://talosintelligence.com/reputation_center/lookup?search=marksatterfield.com)

### Site checker

*   [https://app.webinspector.com/public/tasks/92076309](https://app.webinspector.com/public/tasks/92076309)

### McAfee TrustedSource

*   [https://www.trustedsource.org](https://www.trustedsource.org)

### BrightCloud Threat Intelligence

*   [http://www.brightcloud.com/tools/url-ip-lookup.php](http://www.brightcloud.com/tools/url-ip-lookup.php)

### TrendMicro Site Safety Checker

*   [https://global.sitesafety.trendmicro.com](https://global.sitesafety.trendmicro.com)

### Cyren URL Category Check

*   [https://www.cyren.com/security-center/url-category-check](https://www.cyren.com/security-center/url-category-check)

### Palo Alto Test a Site

*   [https://urlfiltering.paloaltonetworks.com/](https://urlfiltering.paloaltonetworks.com/)

### zVelo Web Categorization

*   [https://zvelo.com/zvelolive/](https://zvelo.com/zvelolive/)

### Barracuda

*   [http://www.barracudacentral.org/lookups](http://www.barracudacentral.org/lookups)

## 3\. References

*   [https://zeltser.com/lookup-malicious-websites/](https://zeltser.com/lookup-malicious-websites/)
