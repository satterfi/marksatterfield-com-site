---
title: "WordPress Plugins (2.0 interact with your users - Mail Handling)"
date: "2019-01-22"
description: "Mail handling. Really. Of all the ways to make your web site \"sexy\", I'll bet a dollar that mail handling doesn't make the top ten on your radar. But I'm here to try to change your"
categories: ["Uncategorized"]
tags: []
draft: true
featured: false
---

Mail handling. Really.  Of all the ways to make your web site "sexy", I'll bet a dollar that mail handling doesn't make the top ten on your radar.  But I'm here to try to change your mind about that.

![A red mailbox with a white stripe](./red-mailbox.jpg)

## Inbound v Outbound

There are two components of mail handling.  There is Inbound mail (where people mail "To" you, that is, you are the recipient of mail), and there is Outbound mail (where you or your web site is mailing people, that is, you are the sender of mail).  Each is handled in a different manner.

## Inbound Mail

When you advertise your "mail handle", you'll either have advertised a mail address of "yourname@yourdomain.com" (your personalized spot on the web) or "yourname@gmail.com" (or other publicly available free mail handler).  I strongly recommend only advertising your personalized spot on the web!  When I see a company using a free mail handler like gmail, I see them only as a company that needs some business advice.  It is unlikely that I'd do real business with them.

Inbound mail handling is accomplished by way of DNS MX records.  Configuring the inbound mail is beyond the scope of this document, because once past the MX records, there are too many options available.  If you would like personalized assistance in configuring your inbound mail handling, please contact me via the contact page.

## Email correspondence from your company

When you receive an email from a company, but it is from a Free "hotmail" or "gmail" account, do you suspect its legitimacy?  Of course you do.  Most people do.  And if you don't, you should.  In a world where Phishing is the easiest way to compromise sophisticated computer systems, email legitimacy should be everyone's concern.

## Lost password correspondence

Lost password

How about when a visitor forgets their password?  Exactly, they need to positively receive a password replacement email.  Even worse, how about if you as the Administrator lose your password?  You absolutely must receive that password replacement email.

WordPress handles outbound mail via a php handler, which might work fine.  Or... it might not work so fine.  Whatever the case, it is a good idea to test it.

## Recommendations

My recommendation is to use a TLS compliant mail service, either one provided by your host company, or a third party service.  When you go to search for a service, you'll find hundreds of options -- MailChimp, TurboSMTP, SendPlus just to name a few.

After much research into many different third party mail handlers, I settled on MailJet.  Why?

* Their perpetually free tier is **6000 messages/month** (200/day), which is sufficient for my needs. Many of the other options give free up to a few months or up to a few tens of thousands of messages.  As you may know from my other posts, I am a supporter of all things free.  I was specifically interested in supporting a company that provided free services.
* The free tier allows both **marketing** and **transactional** emails.  Some of the companies only allow free marketing emails, but explicitly disallow free transactional emails.   For example, MailChimp spells out that transactional emails such as password resets are explicitly omitted from the service, and a different service called Mandrill must be used: "Mandrill can be used for personalized, one-to-one e-commerce emails, as well as automated transactional emails like password resets, order confirmations, and welcome messages."
* The free tier **tracks email delivery**.  You can get reports on what has been delivered, what has bounced, what winds up in SPAM, and other artifacts.  It even reports on when emails are ultimately opened, and when an email is clicked on.  Note that the tracking is not perfect, but it does exist.

Check out this companion article for details on [how to create and install your Mailjet handler](https://www.marksatterfield.com/wp2/wp2/wordpress-plugins-mail-handler-2/).

## A few notes as you consider mail handling

* Keep it simple.  The simpler the better.
* Keep your clients protected and your reputation clean by tightening down your domain's SPF and DKIM.  Test them both vigorously.
* Test your site with mxtoolbox and ....
* Use a unique MailJet account for each domain.

## Conclusions

Email is important.  Whether it be to email blast your customers, or contact them for specials, or request payments, or simply to say hello, email is a critical communications component of any business.

This article explored a consideration to configure domain based outbound email.  By the end of the tutorial, you should be able to send both group and single transactional emails to your friends, family, and customers.

If you need any particular help with your domain, contact me via email.

*History: originally a private WordPress draft dated 2019-01-22; migrated to this site on December 31, 2026 when the WordPress site was retired. Kept as a historical record.*
