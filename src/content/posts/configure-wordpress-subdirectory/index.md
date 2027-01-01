---
title: "WordPress: Transform Your Experience with Subdirectories"
date: "2018-12-31"
updated: "2025-05-19"
description: "Using subdirectories just makes things cleaner.  This article will help you add https, www, and run WordPress from a subdirectory."
categories: ["WordPress"]
tags: ["computer security","wordpress"]
image: "./generated-configure-wordpress-subdirectory-top.webp"
imageAlt: "A tree of nested folders branching from one main website house, paths leading to smaller houses"
imageCredit: "Generated December 31, 2026 with Muse's image model"
draft: false
featured: false
---

Most of us are familiar with files, directories, and subdirectories.   In the art of computer science, directories are a way to organize files into a meaningful hierarchy.  WordPress relies on hierarchical file systems to organize the thousands of required files in a WordPress instance.

> History lesson! Hierarchical file systems were introduced in Microsoft’s world with DOS 2.0!

When installing WordPress, it is reasonable to place the installation itself into a subdirectory instead of in the primary web accessible directory (often called “./public\_html/”). It is easier to manage the WordPress installation if installed in a simple subdirectory such as “/wp/”.  Ease of maintenance is especially important when you are faced with something as drastic as a reinstallation.  It is also just a whole lot cleaner, and you can even install multiple WordPress instances on your domain this way.

Table Of Contents

1.  [Steps involved with deploying in a Sub-directory](#steps-involved-with-deploying-in-a-sub-directory)
    *   [1\. Create a default index.htm to show site under construction](#1-create-a-default-indexhtm-to-show-site-under-construction)
    
    *   [2\. Modify .htaccess to rewrite naked domain](#2-modify-htaccess-to-rewrite-naked-domain)
    
    *   [3\. Install WordPress in Sub-directory](#3-install-wordpress-in-sub-directory)
    
    *   [4\. Update ~/index.php to redirect to the WordPress subdirectory](#4-update-indexphp-to-redirect-to-the-wordpress-subdirectory)
    
    *   [5\. Change WordPress engine to work with the subdirectory](#5-change-wordpress-engine-to-work-with-the-subdirectory)
2.  [Congratulations!](#congratulations)
3.  [Notes](#notes)
4.  [Reference documents](#reference-documents)

## Steps involved with deploying in a Sub-directory

Deploying WordPress in a sub-directory is straightforward.  Follow these steps for success.

Note that this article expects using https on the entire site, and also expects the domain to be hosted on www.

### 1\. Create a default index.htm to show site under construction

This file is going to protect you against casual drivebys and users who land on your domain while you are creating the WordPress instance.

Create “index.htm” in the primary HTML directory (for example, in my Linux hosted sites, the location is public\_html). Place whatever context you wish to have these temporary users to see (for example, “Come back soon!”), or just leave the file blank. HTML markup is not required.

_TEST: Navigate to www.yourdomain.com . The index.htm text should be displayed._

_TEST HTTPS: Navigate to https://www.yourdomain.com. The index.htm text should be displayed._

### 2\. Modify .htaccess to rewrite naked domain

Next, update the host environment to convert all domain access to www & https.  The hidden file .htaccess (note the dot (.) in front of the file .htaccess) is used to rewrite urls.  

While you are working in the .htaccess file, also make all requests convert to HTTPS if you have a certificate installed. If you don’t have a certificate installed, stop here and do this first!

Edit the **_.htaccess_** file (don’t forget the leading period) in your root domain directory (**_/_**) with the following code which will accomplish both tasks:

```
# Reference marksatterfield.com
# Setup ./index.php & https://www

DirectoryIndex index.php index.htm

# This strips off any subdirectories so the index.php is located properly.
<IfModule mod_rewrite.c> 
RewriteEngine On
RewriteBase /
RewriteRule ^index\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]
</IfModule>

# BEGIN Rewrite HTTPS/WWW
# IFCond not HTTPS or not WWW THENRule rewrite with both https & www

<IfModule mod_rewrite.c> 
RewriteEngine On
RewriteCond %{HTTPS} off [OR]
RewriteCond %{HTTP_HOST} !^www\. [NC]
RewriteCond %{HTTP_HOST} ^(?:www\.)?(.+)$ [NC]
RewriteRule ^ https://www.%1%{REQUEST_URI} [NE,L,R=301]
</IfModule>
```

_TEST: Test your site by navigating to http://domain.com , https://domain.com, and http://www.domain.com . Each of the three should land on https://www.domain.com and display the index.htm file created above._

### 3\. Install WordPress in Sub-directory

Now install WordPress itself in a sub-directory.  Let’s say you choose “wp” as your WordPress installation directory.  In the first step, we’ve made sure to mask casual access to the main URL by way of index.htm. Visitors will be presented with the index.htm message instead of a directory listing.

_TEST: Test your site by navigating to https://www.domain.com/wp (or whatever your site and subdirectory are called)._

### 4\. Update ~/index.php to redirect to the WordPress subdirectory

Next, copy the ~/wp/index.php file from your working directory to ~/index.php (remember to copy, do not move). Then Add the /wp/ subdirectory to the appropriate ‘require wp-blog-header.php’ line. The final version will look something like this example.

```
<?php
/**
 * Front to the WordPress application. This file doesn't do anything, but loads
 * wp-blog-header.php which does and tells WordPress to load the theme.
 *
 * @package WordPress
 */

/**
 * Tells WordPress to load the WordPress theme and output it.
 *
 * @var bool
 */
define('WP_USE_THEMES', true);

/** Loads the WordPress Environment and Template */
require( dirname( __FILE__ ) . '/wp/wp-blog-header.php' );
```

_TEST: Test your site by navigating to domain.com . The url should automatically rename to https://www.domain.com/ and WordPress should start._

NOTE An alternative line to dirname( \_\_FILE\_\_ ) is

```
/** Loads the WordPress Environment and Template */
require __DIR__ . '/wp2/wp-blog-header.php';
```

### 5\. Change WordPress engine to work with the subdirectory

Before we take this step, go to your URL.  The URL has been modified by .htaccess to include the subdirectory in the URL itself.  This is not likely what you wanted.  The last step is to clean up your URL.

Log into WordPress, go to the following:  
WordPress >> Settings >> General

You will notice two URLs,

*   WordPress Address (URL), https://www.yourdomain.com/wp
*   Site Address (URL), https://www.yourdomain.com/wp

Change the Site Address to **_https://www.yourdomain.com_** (that is, remove any sub-directory information listed). Leave the WordPress address exactly as it is, with the subdirectory attached.

_TEST: Test your site by navigating to domain.com . The site homepage should come up. Now also test navigating to all the pages and posts on your site. All navigation should be working fine, completely intact._

## Congratulations!

You are all done!  Happy WordPressing!

## Notes

Here is a version of the .htaccess rewrite rules that perform the https & www functions separately:

```
# BEGIN Convert to www & https access

DirectoryIndex index.php index.htm

# This strips off any subdirectories so the index.php is located properly.
<IfModule mod_rewrite.c> 
RewriteEngine On
RewriteBase /
RewriteRule ^index\.php$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.php [L]
</IfModule>
# END WordPress - host from subdirectory modifications


# BEGIN Convert *:// to https://
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
</IfModule>
# END Convert *:// to https://

# BEGIN add www to naked domain
<IfModule mod_rewrite.c>
RewriteCond %{HTTPS} on
RewriteCond %{HTTP_HOST} !^www\.(.*)$ [NC]
RewriteRule ^(.*)$ https://www.%{HTTP_HOST}/$1 [R=301,L]                    

</IfModule>
```

## Reference documents

1.  “Apache redirect www to non-www and HTTP to HTTPS”, [https://simonecarletti.com/blog/2016/08/redirect-domain-http-https-www-apache/](https://simonecarletti.com/blog/2016/08/redirect-domain-http-https-www-apache/)
2.  “Giving WordPress Its Own Directory”,  
    [https://codex.wordpress.org/Giving\_WordPress\_Its\_Own\_Directory#Pointing\_your\_home\_site.27s\_URL\_to\_a\_subdirectory](https://developer.wordpress.org/advanced-administration/server/wordpress-in-directory/)
3.  “Changing The Site URL”,  
    [https://codex.wordpress.org/Changing\_The\_Site\_URL](https://developer.wordpress.org/advanced-administration/upgrade/migrating/)
4.  “Non WWW To WWW Redirect With HTACCESS”, https://techstream.org/Web-Development/HTACCESS/WWW-to-Non-WWW-and-Non-WWW-to-WWW-redirect-with-HTACCESS
5.  “RewriteRule Flags”,   [http://httpd.apache.org/docs/current/rewrite/flags.html#flag\_e](https://httpd.apache.org/docs/current/rewrite/flags.html)
6.  “Mod\_Rewrite Variables Cheatsheet”,  [https://www.askapache.com/htaccess/mod\_rewrite-variables-cheatsheet/](https://www.askapache.com/htaccess/mod_rewrite-variables-cheatsheet/)
7.  [Protecting wp-login.php](post/wordpress-login-security/)
8.  [WordPress security Plugins](/post/wordpress-plugins-security-confidentiality-integrity-availability/)
9.  [Managing multiple WordPress sites](/post/managing-multiple-wordpress-sites/)

*Image history: the illustrations in this article were generated on December 31, 2026 with Muse's image model (prompts specified no text, logos, brands, or recognizable people or characters). They replaced Pixabay stock photographs, removed in a copyright audit that day because this site's public repository should not redistribute stock files standalone.*
