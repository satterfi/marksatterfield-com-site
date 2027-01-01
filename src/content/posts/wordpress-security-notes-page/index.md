---
title: "WordPress Security - notes page"
date: "2019-02-19"
description: "See https://kinsta.com/blog/wordpress-automatic-updates/ There are several WordPress update typologies, outlined as follows: 1. WordPress Core updates 1. Minor updates to include S"
categories: ["Uncategorized"]
tags: []
draft: true
featured: false
---

(See https://kinsta.com/blog/wordpress-automatic-updates/)

There are several WordPress update typologies, outlined as follows:

1. WordPress Core updates
   1. Minor updates (to include Security and Maintenance)
   2. Major updates
2. Plugin updates
3. Theme updates
4. Translation updates

Each of these categories is handled differently from within WordPress.  WordPress 3.7 introduced Automatic WordPress Core Minor Updates.

## Software Firewall

"

One Best Security Plugin For WordPress or Combination of Plugins?  
MARCH 18, 2017 BY MICHAEL (THE AUTHOR) 212 COMMENTS  
Share the knowledge...Share on FacebookShare on Google+Tweet about this on TwitterShare on LinkedIn  
the best security plugin for WordPress

1. Intro

Let me assume you are concerned about your website safety or have already been hacked. And you would like to know what is the best security plugin for WordPress out there. You might have heard of some of them and you don’t know which one to choose to make your site protected from hackers and malicious bots.

I’ve made a research on WordPress security plugins and solutions and would like to report my results and thoughts.

I’ve written this article with the following aim: to help you protect your WordPress site using security plugins, combinations of plugins and solutions (both free and paid) and help you understand why you may want to choose this or that WordPress security solution.

Although I published an initial version of this article in 2015, all the points of this article are valid today. I keep an eye on the main changes and update the article when anything significant should be added or modified. The conclusion is the first part that I keep up-to-date above all.  
This article is one of the most popular ones on my website. And I keep it ever-green for the best benefit of you (my readers).

By the way, you can find A LOT OF of useful information in the comments. (Ctrl+F can be a good friend to save time ? )

This article was last updated on October 25, 2017

2. Answers to what questions you’ll find in this article

What are the levels of website security? (hint: it’s not just a plugin)  
How different are WordPress security plugins? (hint: compared features of Sucuri, iThemes (Better WP security), WordFence, BulletProof Security)  
Which plugin or product for your WordPress website do you need? (hint: compare plugins by their functionality, usability and price)  
How you can protect your WordPress site to be more confident about its security? (hint: combine security plugins and other tools)  
This article is pretty huge, so apart from the table of contents below I’m putting now links to the take-aways for more convenience:

Interactive chart that contains WordPress security plugins and solutions comparison with ratings.  
Comparison table of WordPress security plugins and products features.  
Conclusion and recommendations.  
For easy navigation in this post use these links:  
Contents [hide]  
1. Intro  
2. Answers to what questions you’ll find in this article  
3. Before we get into details… Or what I kept in mind when I wrote this article  
4. The anatomy of WordPress security – general overview  
5. Hosting and server level of security  
6. Network level of security (web application firewall)  
7. Client level of security  
8. Website application level of security (Secure your WordPress site!)  
9. Plugins and solutions to protect your WordPress website  
How to choose a security plugin – General factors for consideration  
The list of cornerstone security plugins that are featured in this article  
9.1. Sucuri Security – Auditing, Malware Scanner and Security Hardening (Free)  
Sucuri company’s general overview  
What the free Sucuri Security plugin does  
User experience  
Other notes  
Rating chart for free Sucuri Security scanner  
9.2. Sucuri Website Firewall (CloudProxy)  
What it does  
User experience  
Other notes  
Rating chart for Sucuri Website Firewall (CloudProxy)  
9.3. Sucuri Website Antivirus (Paid)  
What it does  
User experience  
Other notes  
Rating chart for Sucuri Website Antivirus  
9.4. iThemes Security (formerly Better WP Security) (Free)  
General overview  
What the free iThemes Security plugin does  
User experience  
Other notes  
Rating chart for the free iThemes Security plugin  
9.5. iThemes Security Pro (Paid)  
What iThemes Security Pro does in addition to the free version  
User experience  
Rating chart for iThemes Security Pro product  
9.6. Wordfence Security (Free)  
General overview  
What free Wordfence Security plugin does  
User experience  
Other notes  
Rating chart for free Wordfence Security plugin  
9.7. Wordfence Security Premium (Paid)  
What Wordfence Security Premium does in addtion to the free version  
User experience  
Rating chart for Wordfence Security Premium plugin  
9.8. BulletProof Security (Free)  
General overview  
What the free BulletProof Security plugin does  
User experience  
Other notes  
Rating chart for free Bulletproof Security plugin  
9.9. BulletProof Security Pro (Paid)  
What the paid version does in addition to the free one  
User experience  
Rating chart for paid BulletProof Security Pro plugin  
9.10. Other plugins  
10. Combination of plugins/solutions to maximize effectively your WordPress security  
Why one plugin may not be enough  
A note about how I combined plugins into suggested security solutions  
Warnings before combining security plugins or solutions  
So how many and which plugins do you need?  
10.1. Free minimalistic no-heavy-security-plugin solution  
Overview  
Rating chart for free minimalistic no-heavy-security-plugin solution  
10.2. Free Solution To Protect, Scan and Monitor  
Overview  
Rating chart for this free solution  
Other notes  
– General overview of full solutions based on a cornerstone paid product  
10.3. Full Sucuri Protection and Backup Solution  
Overview of the solution  
Rating chart for the solution  
10.4. Full iThemes Security with Sucuri Firewall and Backup Solution  
Overview of the solution  
Rating chart for the solution  
10.5. Full WordFence solution with Sucuri Firewall and Backup Solution  
Overview of this solution  
Rating chart for the solution  
10.6. Full BulletProof solution with Sucuri Firewall and Backup Solution  
Overview of this solution  
Rating chart for the solution  
11. All-in-one interactive score table for WordPress security plugins and solutions  
12. WordPress security plugins compatibility  
13. WordPress security plugins and products features comparison table  
14. Conclusion  
3. Before we get into details… Or what I kept in mind when I wrote this article

Unlike many other bloggers who just list the most well-known security plugins and underline their features and benefits, I’d like to make it more detailed and useful for you.

My uttermost aim in this post is to help you with protecting your WordPress website and make security issues more clear for you so that you don’t just install a plugin or two, but could also understand more details about security.

Otherwise, if you don’t want to see what this or that security plugin or product does, you may get a false feeling of security or even break your website completely.

But you may say, “Hey, I just want the stuff that works and don’t want to read about security or any technical details! Just tell me what is the best WordPress security plugin and I’ll go!”

You desire may be reasonable (and I will answer this question fully in the Plugins and Solutions section), but before all, I’d want to say that I’d like you to become a frequent reader of my blog (and maybe a good friend, why not?)

And so I feel a big responsibility for what I tell you. That’s why I have to explain why this or that security plugin may be a good fit for your WordPress site and what limitations this or that security plugin has.

By the way, if you don’t want to take responsibility for your website safety and you’re not going to learn the basics of WordPress security), then go with managed hosting. A great and comparatively inexpensive choice for beginners is WP Engine (see my review here). They don’t just take care of your website server-side technical and security issues, but they will also fix your site for free if it gets hacked (they use Sucuri service for that; by the way – see more details about this service reviewed below in this article).

But if for some reason you don’t want to use managed hosting or some other mamaged solution (for example, in case you have a small budget or you prefer keep a fuller technical control over your website), then you may find this article very useful for you.

Alright, here we go.

4. The anatomy of WordPress security – general overview

In order to choose the best security plugin or solution for your WordPress site, you need to understand what different plugins do, what vulnerable areas and defensive barriers of your website they are designed for. If you don’t understand the basics of website security, then you may get a false feeling of being secure after installing some plugin that does not protect you as much as you thought (I repeat this idea, because it’s important).

So here’s the general overview of a website security protection nodes (I’m talking about personal or small/medium business websites, not corporate web applications):  
wordpress security levels

This picture above will help you understand what you can control directly and what you can not control directly. As you can see on the simple image above, your website security can be presented within the following levels:

Outer network level (outside of your server – it may be proxy, software/hardware firewalls)  
Hosting level (it includes server level and a part of networking)  
Website application level (your WordPress site) – this is the main part of this article  
Client level (your computer’s security, safe network environment and your common-sense security measures)  
Some information below may be or may be not a breaking news for you, but I include it for consistency so that you could see the whole picture and the ways how your website can be compromised and protected.

5. Hosting and server level of security

Who is directly responsible for your hosting and server level security:  
If you use a shared web hosting (not VPS or dedicated server), then hosting and server level security is up to your hosting provider. They should setup properly their servers and protect them, set up network firewalls, organize a safe hosting account environment for you, do constant monitoring, scanning, auditing etc.

What if your hosting is managed not properly:  
If your hosting is poorly managed, then you not only get much more threats and attacks on your website (which is theoretically tolerable if you have a good website security), but your website can be hacked on a server level, kind of from the inside environment. And there’s no way you can fully protect from it on your own – only your hosting can do it.

How you can protect your site on this level:  
The best thing you can do is to choose your web hosting wisely and take into consideration hosting companies’ professionalism, and do not fall for shining misleading marketing of many hosting providers on the market.

6. Network level of security (web application firewall)

This is kind of filter between outer world and your website. It’s purpose is to additionally protect your website from malicious traffic (spam, bots, DDoS attacks etc) and hacking attempts providing more performance to your website.

Who is directly responsible for your hosting and server level security:  
It’s you who decide whether to use this additional level of your website protection.

How you can protect your site on this level:  
It’s as simple as subscribing to the cloud/proxy-based and caching service such as Sucuri Website Firewall (the most professional), Incapsula, MaxCDN, CloudFlare etc.

7. Client level of security

How you can protect yourself on this level:  
Consider these four areas of client level security:

Protect your computer (use antivirus software plus firewall for your computer).  
Use safe network environment (e.g. don’t use sensitive data when using public wifi hotspots).  
Take basic security measures to protect your sensitive data (e.g. don’t keep your passwords written on sticky notes that can be lost or stolen).  
Be cautious when working online or with alien files and programs (e.g. don’t open emails, files or URLs that look suspicious).  
Who is directly responsible for client level of security:  
Of course, it’s you ?

What if you fail to secure your computer and your action online:  
If you fail in this area, your website may be contaminated via the files you upload to your website or simply your password can be stolen by malware program.

8. Website application level of security (Secure your WordPress site!)

Here’s the main part of this post. It’s about hardening your WordPress site and using plugins, products and services to secure you website.

Who is directly responsible for this level of security:  
If you do the technical part of maintaining your website on your own, then it’s you who is in charge of it.

But if you don’t want to do WordPress security yourself, the very cost-effective solution is to choose a fully-managed hosting that apart from many other things provides necessary security for your website so you feel confident.

What if you do not secure your website on this level?  
Sooner or later you will be hacked. Malicious bots and human hackers first of all target the easiest websites. So if you don’t do proper preventive security measures, it’s very likely that you’ll be hackers’ victim soon.

What you can do to protect your WordPress site:  
I will talk about it below in this post. For now, I will just list the areas that you should be aware of in order to be sure that you handle your website security properly.

Here is what you should pay attention to when securing your WordPress website:

Protection (or prevention, i.e. don’t let hack happen in the first place)  
Monitoring (watch for suspicious activity like file changes, unauthorized logins etc. – yes, security is not a set-and-forget thing)  
Scanning (find vulnerabilities and hacks before they do too much harm for you)  
Post-hacking (restore or clean up your hacked online assets the most effective way with the least losses)  
The above list is important because different plugins and solutions focus on different areas above. So WordPress security is not a simple thing, but as you can see, it is a complex issue. And all aspects of website security are not covered very well by one single plugin (unlike many people may think).

I know that most people don’t want to do anything until it may be too late. If you one of these people, I’d recommend you focusing at least on basic protection and post-hacking strategy. It will let you avoid most hacking issues and restore your website (almost) without losses.

Having said that, if you think you don’t want to deal with any plugins yourself and you don’t have a budget to go with managed hosting, then do at least some actions and follow approaches from this article about securing WordPress with your own hands and free of charge. It’s basically about updating regularly, having a strong password and always keeping a fresh backup of your site. If you do at least this, then you are already more protected that an average website owner.

Although WordPress itself is a pretty secure thing, there are weak spots in its security which are themes, plugins and a lack of expertise or awareness of an end-user. That’s why WordPress sites get constantly hacked. It makes security plugins a hot topic.

So next sections are about plugins and solutions that will help you enhance protection of your WordPress site.

9. Plugins and solutions to protect your WordPress website

How to choose a security plugin – General factors for consideration

Before all, I’ll emphasize one more time – no single plugin is designed to cover all aspects of WordPress security. For a complete security protection you need to use a combination of plugins and/or paid products and services and be security-concerned while you work online in general. You will see below suggestions on both single plugins and complete solutions.

One of the ideas how I could structure this article was making a comparison table of security features that different plugins offer. But I decided not to go only this way and here’s why:

Judging only by a number of features is not the best way to choose a security plugin or product, because the competition of which plugin has more features after some limit becomes kind of marketing game and not really useful reasoning.  
Features should be taken into consideration, but it’s better if you understand the overall principles of security, otherwise you can be misled by a mass of security slang words and user interface sugar promises that can be really good but not the most important thing.  
In addition to considering number of features, I believe it makes a lot of sense to focus on the most prominent features and areas that this or that plugin is very well designed for (the areas are listed above, and I repeat them now: protection, scanning, monitoring, post-hacking).  
The tricky thing is to know (or trust a developer) whether each feature in a plugin works properly.  
What also matters is efficiency of security plugins (or solutions) and users’ feedback.  
The convenience of plugin usage plays also an important role (especially for newbies) considering everything else equal.  
Professionalism of developers is also a very important factor, not only because security is vital, but because it’s a constantly evolving sphere that requires dedication, fast and reliable updates. That’s why it’s not recommended to use security plugins developed by amateurs, for marketing purposes, or abandoned plugins.  
The list of cornerstone security plugins that are featured in this article

I’ve chosen the most well-known and established WordPress security plugins developing companies and brands that offer comprehensive security solutions and have a good reputation according to wordpress.org feedback:

Sucuri Security  
iThemes Security (former Better WP Security)  
Wordfence  
BulletProof Security  
There are also some well-known plugins that are targeted not as comprehensive WordPress security solutions, but focus on some specific areas (for example, firewall, authentication, backup tools). I’ll mention some of them in this article as well.

Disclosure:  
Please note that I haven’t tested in-depth the mentioned plugins and solutions against actual malware, backdoors and attacks. But these both free and paid products are very well-established and are ones of the best on the market in this WordPress security segment.

My research results and ratings are based mainly on features that these security plugins and solutions have as well as on information and reviews found on the web and from my readers. Also I take into account my own experience with the products.

9.1. Sucuri Security – Auditing, Malware Scanner and Security Hardening (Free)

Sucuri company’s general overview

Sucuri is a company that specializes in website security protection, monitoring, scanning and cleaning up.  
Sucuri’s market advantage is that they have developed a unique functionality of a semi-automated mechanism of website cleaning up. So you can get you website cured (and then protected for a subscription period) for a unbelievably low subscription fee.  
Sucuri offers 3 products (one of them is free) that covers a full range of protection, monitoring, scanning and post-hack cleanup solutions for WordPress.  
Sucuri is founded and managed by web security technicians rather than marketers. In my opinion, from many perspectives it may be considered as a huge advantage.  
What the free Sucuri Security plugin does

The most prominent features of free Sucuri Security plugin are:

Easy (1-click) website hardening (restricting access to some vulnerable WordPress directories, disabling theme and plugin editor and less critical options)  
Your WordPress core files integrity checking (checks if your WordPress files were changed against a remote sample installation and shows you the changes with option to restore)  
Comprehensive logging of activity on your website (logins, plugins installing/updating etc)  
Remote website scanning (powered by Sucuri‘s service SiteCheck) is to check if your site is hacked, contaminated or blacklisted. (Hacking/contamination scanning is not in-depth compared to a paid Sucuri Antivirus, but it’s good and convenient considering it’s free)  
For the full list of features see the detailed features comparison table.

User experience

Very easy and beginner user-friendly.  
Sucuri Security plugin dashboard:

Sucuri Security Plugin dashboard

You may find some videos demonstrating user interface of this plugin on the plugin’s page on wordpress.org

Other notes

Sucuri Security plugin does not provide the whole range of security measures, so it’s recommended to use it with other plugins (see some solutions below).  
Check out free Sucuri Security plugin

Rating chart for free Sucuri Security scanner

Sucuri Security - Auditing, Malware Scanner and Security Hardening (Free)  
Pricewww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Free  
Protectionwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Quite effective but not as complete as desired  
Scanningwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Not in-depth, but good as a free product  
Monitoringwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Neat and good, but providing more utility tools could be an advantage  
Post-hackingwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Provides just additional hardening measures, but no complete solution  
Beginner user friendlinesswww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Easy, comprehensive, helpful explanations and tips  
Overallwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Great in conjunction with additional plugins (see Combination of Plugins section below)  
Show me what stars mean

9.2. Sucuri Website Firewall (CloudProxy)

What it does

In short, Sucuri Website Firewall (CloudProxy) is a proactive (unlike monitoring and malware detection, which is reactive) approach to your website security. It’s a cloud-based protection for your website (all traffic goes through Sucuri cloud environment).

The most important features are:

stops attacks before they reach you website  
prevents vulnerabilities exploitation  
optimizes performance (four caching options)  
User experience

Sucuri Firewall dashboard  
Sucuri Firewall dashboard

To activate the Sucuri Firewall all you basically need is to change your A record for your domain. If you don’t know how to do that, you may open a support ticket and the support will do it for you.

Also, you may fasten your website by enable caching option and specifying optionally a server location (for example, if your traffic goes mainly from the North America, you select US server location). By the way, according to my research Sucuri Firewall made my website faster by 2.3 times.

Other notes

Although there’s a separate product Sucuri Firewall, you may want to install a free Sucuri Security – Auditing, Malware Scanner and Security Hardening plugin where Sucuri Firewall’s interface is included as an add-on feature (see the image above).

Also consider using paid Sucuri Antivirus solution, which already includes Sucuri Firewall. (I review it in the next section below.) In this case you can set up the Firewall within Antivirus dashboard.

Check out Sucuri Website Firewall (CloudProxy)

Rating chart for Sucuri Website Firewall (CloudProxy)

Sucuri Website Firewall (CloudProxy)  
Pricewww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Starting from $9.99/mo - one of the most affordable options among other cloud-based solutions  
Protectionwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Great as cloud-based firewall, but not enough for a complete security solution  
Scanningwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Does not do it  
Monitoringwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Does not do it  
Post-hackingwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Does not do it  
Beginner user friendlinesswww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Sucuri support can set everything up for you

The product is great in its niche, but for a complete security solution it’s recommended to use it together with other plugins or products (see Combination of Plugins section below)  
See Cloud Proxy price options here.

Show me what stars mean

9.3. Sucuri Website Antivirus (Paid)

What it does

Sucuri Website Antivirus is a comprehensive WordPress security solution that provides a great balance between functionality, usability and a peace of mind.

The advantages of this paid product that add up to the free Sucuri Security Scanner plugin are below.

The most important ones are the following:

in-depth scanning,  
malware and other security issues monitoring and detection,  
file change detection (the core files),  
and the most outstanding one – cleaning up in case you gets hacked (unlimited times, no charge).  
Antivirus includes Firewall Product (CloudProxy). So its main features are:

stop attacks before they reach you website,  
prevent vulnerabilities exploitation,  
performance optimization (four caching options; making a website faster by 35%-136% according to my research),  
premium support.  
In my opinion, Sucuri Website Antivirus is the product of choice if you want the most complete and hassle-free security for your website.

User experience

User interface of Sucuri Antivirus product is presented with its easy-to-use dashboard that is available from Sucuri external web application (it’s not a part of your WordPress dashboard):  
Sucuri Antivirus dashboard

A free part of this product is Sucuri Security – Auditing, Malware Scanner and Security Hardening plugin which you can access within your WordPress dashboard. But if you use Sucuri Antivirus, then this free plugin is redundant.

Other notes

Although Sucuri Antivirus is quite a complete solution, consider combined solutions below in this article that add up backup system and additional authentication protection.

Also, it’s worth saying once again that Sucuri Antivirus offers unlimited cleaning up service which means that without additional charge in case of your website contamination it will be cleaned up from any malware, blacklisting and everything that goes or may go with it. It’s a winning advantage among other product I review in this article.

Check out Sucuri Website Antivirus

By the way, Sucuri security products for websites gain more and more recognition not only by website owners, but also by hosting companies. For example, WPEngine hosting‘s plans include Sucuri protection for free. another hosting that partners with Sucuri and that I recommend is A2Hosting.

Rating chart for Sucuri Website Antivirus

Sucuri Website Antivirus (includes CloudProxy - Sucuri Website Firewall)  
Pricewww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
$199.99/year - Good price for the service  
Protectionwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Adding two-factor authentication protection would make it 5 stars (see Combination of Plugins section below)  
Scanningwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Very well covered  
Monitoringwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Very well covered  
Post-hackingwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
It's great, and adding backup solution would make it even greater (see Combination of Plugins section below)  
Beginner user friendlinesswww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Easy and clear  
Overallwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Very convenient and practical solution  
Show me what stars mean

9.4. iThemes Security (formerly Better WP Security) (Free)

General overview

iThemes is a company that focuses on web design training and developing plugins, themes and other solutions for WordPress.  
iThemes security plugin focuses on protecting website. Besides, iThemes suggests using free remote malware scanning virustotal.com service) and post-hacking (third party paid services)  
iThemes also offers packages that include not only security products, but also backup service, themes, WordPress management and other plugins, which can be cost effective when bought together.  
What the free iThemes Security plugin does

The most prominent features of this free plugin are:

A prioritized to-do list of security-hardening items to help you protect your site with 1-click for each security item  
File change detection (it compares files with their versions saved at a previous check to help you find out if the changes were made not by you)  
Remote website scanning (powered by 3-d party service – virustotal.com) which can identify if your website contains virus or other malicious content. (Note that it’s not in-depth scanning tool and can not be used as a comprehensive alternative to a antivirus/scanning software that is installed locally on your server).  
For the full list of features see the detailed features comparison table.

User experience

A screen shot of the plugin front page:

iThemes security entire short to-do list

More screenshots are here.

The plugin may seem to have a lot of settings (which can be a bit frustrating for a newbie), but on the other hand it gives more control and flexibility.

Logging (as a part of monitoring) is detailed but at the same time it may be overwhelming or not friendly for a non-technical newbie.

It may cause some server load when working with file change detection (may cause slowdowns or other issues if your server is not good enough – it’s recommended to have 128 MB of RAM on your server).

Other notes

Since free iThemes Security plugin offers some powerful features, some people experience troubles with their websites when starting using the plugin (in general, any plugin can break something in your website, so make a complete backup before installing plugins).

Rating chart for the free iThemes Security plugin

iThemes Security plugin  
Pricewww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Free  
Protectionwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Quite good, but would be more efficient with firewall features (see Combination of Plugins section below)  
Scanningwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Not in depth, but good as a free product  
Monitoringwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Provides detailed log of file changes which is great if you are a bit tech-savvy, but newbies may find it not friendly  
Post-hackingwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Not a complete solution - provides only scheduled database backups  
Beginner user friendlinesswww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Some parts are easy and clear, some parts are more technical and settings may seem a bit puzzling for a newbie  
Overallwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Good plugin. Recommended to use with other plugins and/or solutions (see Combination of Plugins section below)  
Show me what stars mean

9.5. iThemes Security Pro (Paid)

What iThemes Security Pro does in addition to the free version

Paid product iThemes Security Pro offers:

Security activity auditing (logins, logouts, file changes, intrusions etc)  
Malware/backdoor scheduled scanning/detection (application-side, which is more reliable and in-depth than any remote scan)  
Scheduled file change detection  
Adds some protection (e.g. forbids php execution in uploads folder, enforcing strong passwords, anti-spam captcha and others)  
Database backups management  
Two-factor authentication  
Premium support  
User experience

Technically it’s the same plugin as the reviewed free iThemes Security plugin but with additional features.

Rating chart for iThemes Security Pro product

iThemes Security Pro plugin (paid)  
Pricewww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
$80/year  
Protectionwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Good, but would be more efficient with firewall features (see Combination of Plugins section below)  
Scanningwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Very well covered  
Monitoringwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Very well covered  
Post-hackingwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Not a complete solution - provides only scheduled database backups  
Beginner user friendlinesswww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Some parts are easy and clear, some parts are more technical and settings may seem a bit puzzling for a newbie  
Overallwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.comwww.dyerware.com  
Good solution, and for more functionality see Combination of Plugins section below  
Show me what stars mean

9.6. Wordfence Security (Free)

General overview

Wordfence is a department of Feedjit Inc. which provides live traffic feed and WordPress security software.  
Wordfence is famous for its free plugin that has a powerful application-side (i.e. not remote) malware detection/scanning and live traffic audit features.  
What free Wordfence Security plugin does

The most advantageous features of this free plugin are:

In-depth scanning for malware which runs manually or automatically once per day (paid version offers a scheduled scanning)  
Live traffic display (including bots, crawlers etc)  
Firewall which blocks botnet atacks and other common security threats  
Options to repair files if they have been changed  
Optimizes your site speed using Falcon caching (you don’t need to use other caching plugins)

"

https://researchasahobby.com/best-security-plugin-for-wordpress-combination/

What free Wordfence Security plugin does

The most advantageous features of this free plugin are:

In-depth scanning for malware which runs manually or automatically once per day (paid version offers a scheduled scanning)  
Live traffic display (including bots, crawlers etc)  
Firewall which blocks botnet atacks and other common security threats  
Options to repair files if they have been changed  
Optimizes your site speed using Falcon caching (you don’t need to use other caching plugins)

"

WordFence.... gives this information... "appears to be abandoned" about abandoned plugins... good information!  Having abandoned plugins is a security issue.

Up until the moment of this writing, I've been using a free version of "Wordfence Security" by Wordfence [see Reference: WordFence].  The free version blocks IP by reputation, throttles brute force login attempts, and emails me when anyone logs into the system.  After all, I should know who is logging in, and from where, so this is all good stuff.

UPDATE:  Wordfence Usage T&C have been updated!  Per the web site, "Wordfence Security is 100% free and open-source..."

But then.... !  As I was reviewing the WordPress site about Wordfence, I noticed a different firewall type product called "[Shield Security for WordPress By iControlWP](https://wordpress.org/plugins/wp-simple-firewall/)".

Looking over the many configuration items available in Shield Security, it is worth a try.  I'll be evaluating this plugin for the next few weeks.

For what it is worth, Wordfence is a great Plugin, even the free version.  But I prefer to support the open source for all versions where available.  I'll get back to you on whether Shield Security meets my expectation.

## Backups

At this time I am using "UpdraftPlus - Backup/Restore" for periodic backups.  The plugin allows backups to a Google Drive repository, which is fantastic!

From time to time, moving or migrating a WordPress instance is required.  For that task I've used the free version of "Duplicator – WordPress Migration Plugin" extensively, and it works fantastically!   The free version does not offer periodic backups nor cloud storage options, which is why UpdraftPlus is being used for backups.

## Speed and caching

As my sites matured, so did my speed decrease, as one might likely expect.  How to combat speed problems?  Content Delivery Networks.

"Jetpack by WordPress.com" offers an Image Content Delivery Network, caching images for faster page loads.

References

1. https://kinsta.com/blog/wordpress-automatic-updates/

*History: originally a private WordPress draft dated 2019-02-19; migrated to this site on December 31, 2026 when the WordPress site was retired. Kept as a historical record.*
