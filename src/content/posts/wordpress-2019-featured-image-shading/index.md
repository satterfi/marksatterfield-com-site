---
title: "Brighten Your Website: How to Remove the Default Featured Image Shading in WordPress 2019 Theme"
date: "2019-01-24"
updated: "2023-07-11"
description: "This article is going to help you change the built in WordPress 2019 Gutenberg Featured Image shading."
categories: ["WordPress"]
tags: ["2019","default color","featured image","shading","twenty nineteen","wordpress","wordpress 2019"]
image: "./sunset-key-largo.gif"
imageAlt: ""
draft: false
featured: false
---

This article is going to help you change the built in WordPress 2019 Gutenberg Featured Image shading.

> “I say there is no darkness but ignorance.”
> 
> William Shakespeare, Twelfth Night

William Shakespeare warned us that there is no darkness but ignorance. Applying the quote to this blog post, there are two darknesses — ignorance, and also the darkness that envelops the Featured Image on the newly released Twenty Nineteen theme!

Table Of Content

1.  [Introduction](#introduction)
2.  [1\. Log in as Administrator](#1-log-in-as-administrator)
3.  [2\. Disable 2019 filter](#2-disable-2019-filter)
    *   [Go to Customizer](#go-to-customizer)
    
    *   [Go to Colors](#go-to-colors)
    
    *   [Disable Filter](#disable-filter)
4.  [3\. Add nobackground CSS](#3-add-nobackground-css)
    *   [Open the Additional CSS editor](#open-the-additional-css-editor)
    
    *   [Add featured image CSS](#add-featured-image-css)
5.  [4\. Publish](#4-publish)
6.  [The final product!](#the-final-product)
7.  [Acknowledgement](#acknowledgement)

![Featured Image shading from Key Largo with WordPress 2019 Gutenberg darkening and color enhancement](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/WP-Darkened-Featured-Image-1024x515.png)

Darkened and Color Enhanced by default Featured Image

## Introduction

As many of my colleagues followed suit, I was excited with the most recent WordPress offering! I quickly update to WordPress 5.x, and Gutenberg blocks, and Twenty Nineteen … and bam, gosh I do not like those darkened Featured Images! While I am sure it is just that I am not yet used to them, this Darkness Factor must go! Another reason is that I have folks complaining because they didn’t ask for this “new shading” darkness, it just showed up.

In this article I’m going to show you the easy way to get rid of those colored Featured Images. Stick with me, it is just a few steps.

Before we start, let me mention there is some amount of controversy over changing this darkening behavior. The reason for the default darkening behavior has to do with contrast, and making sure the text on your main page shows up adequately. After you have completed this task, make sure your text shows up reasonably well.

In my opinion, it is always good to have options. As you get more familiar with the 2019 theme, you may even want to change the behavior back to default. It is easy enough to do. Enough said, here is how to updated the WordPress 2019 Featured Image default color enhancement.

There are only two configuration items to make all this happen. The first is to turn off the 2019 Filter. The second is to add CSS to remove shading.

## 1\. Log in as Administrator

![The WordPress menu when you Login to WordPress as Administrator](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/WP-Appearance-1-300x205.png)

Login to WordPress as Administrator

First thing you’ll have to do is log in as Administrator. If you’ve read my blog post on Security, I’ll expect that the username is NOT admin! 🙂

You actually don’t have to be Admin, you just have to have the ability to change the Appearances section of WordPress.

## 2\. Disable 2019 filter

The first step is to disable the filter.

### Go to Customizer

![WordPress menu - Appearance > Customize](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/WP-Customizer-300x89.png)

WordPress menu – Appearance > Customize

Click through to the 2019 Theme Customizer.

### Go to Colors

![Active Theme 2019 > Colors](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/WP-Colors-300x185.png)

Active Theme 2019 > Colors

Click through to the Colors menu.

### Disable Filter

![Colors Primary Color Default & Disable Filter](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/WP-Apply-a-filter-300x279.png)

Colors Primary Color Default & Disable Filter

Uncheck “Apply a filter to featured images using the primary color”.

While you change the default, keep a note of this option! You might even consider dabbling in the Custom Color area just to get a better understanding of what this option accomplishes.

Before you continue with the next step you should go check your Featured Image. It might be to your liking! Here is what mine looked like.

![Darkened but not color enhanced Featured Image](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/WP-Darkened-but-not-colored-Featured-Image-1024x517.png)

Darkened but not color enhanced Featured Image

## 3\. Add nobackground CSS

The second step is to update the CSS.

### Open the Additional CSS editor

![WordPress 2019 Theme Additional CSS editor](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/image-222x300.png)

WordPress 2019 Theme Additional CSS editor

We’ll be adding a little code to the CSS editor here. CSS editing in WordPress is not complicated, so don’t get worried!

On the Twenty Nineteen theme Customizer page, there is a link to “Additional CSS”. This allows you to modify CSS attributes in a controlled environment. If anything goes wrong, you can just go right back into this area and delete any customizations. The rest of CSS will remain intact! This “Additional CSS” area basically adds to and overwrites any competing CSS attributes.

### Add featured image CSS

![Additional CSS editor](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/image-1.png)

Additional CSS editor

In the Additional CSS Editor, add the following CSS

.site-header.featured-image:after {   
   background: none;   
   } 

The Additional CSS area will look like this when you are done. And your Featured Image preview will be the featured image with no shading!

## 4\. Publish

![Theme Publish](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/image-2-300x187.png)

Theme Publish

Click the Publish button at the top of the page, and you are done!

## The final product!

This is the way the image was supposed to look.

![Featured Image with no color enhancements](https://www.marksatterfield.com/wp2/wp2/wp/wp-content/uploads/2019/01/WP-Featured-Image-with-no-color-enhancements-1024x508.png)

Featured Image with no color enhancements

## Acknowledgement

Shout out to [@addweb-solution-pvt-ltd](https://wordpress.org/support/topic/featured-image-filter/) who was the first post I found with the necessary CSS. Thank you!
