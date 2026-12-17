---
title: "Enable Zip Archive for Duplicator in HostMantis"
date: "2025-05-18"
description: "Are you using a utility that requires Zip Archive Enabled in WordPress? For me, this was the backup utility Duplicator. And there’s the pain point. This took quite a bit longer to find than I expected! Here’s the journey"
categories: ["Computer security","WordPress"]
image: "/images/2025/05/Gemini_Generated_Image_8t05ns8t05ns8t05.png"
---

Are you using a utility that requires **_Zip Archive Enabled_** in WordPress? For me, this was the backup utility Duplicator.

And there’s the pain point. This took quite a bit longer to find than I expected! Here’s the journey to success.

## 1\. The Issue

The issue arose because I wanted to backup my site using Duplicator with Zip archive.

![](/images/2025/05/image-6.png)

Most of the documents mention changing this in WHM. This was not the case for me.

Of note: What you are about to do has the capability of totally crashing your WordPress site. Be sure to document any changes you make, and test the changes regularly in an incognito window or another computer.

## 2\. The Fix

Log into your hosting company

![](/images/2025/05/image-7-1024x482.png)

Access WHM

![](/images/2025/05/image-8.png)

Go to List Accounts in the left hand menu

![](/images/2025/05/image-9.png)

Access the cPanel for the site in question

![](/images/2025/05/image-10.png)

Click Select PHP Version

![](/images/2025/05/image-11-1024x763.png)

Select Extensions

![](/images/2025/05/image-12-1024x715.png)

Scroll down to activate Zip

![](/images/2025/05/image-13-1024x533.png)

Test your site in Incognito window

Go back to Duplicator to confirm it is working!

![](/images/2025/05/image-14.png)

Zip backups selected, and no errors! We’ve fixed the issue.

Now you can create a Zip archive.

## 3\. But now the question, should you?

Up until now, I’ve used Zip archives because I’ve had issues with Daf archives where the entire site would not be handled. I’m reading this shouldn’t be the case… but it just has been.

Let me know, do you Daf or Zip?
