---
title: "Practical use cases for the picture element"
publishDate: "2016-02-01"
tags: ["performance","development"]
heroImage: "./images/practical-use-cases-for-the-picture-element-css-rule.jpg"
heroImageAlt: "css-rule"
---

The brave new world of responsive images has already been explored and explained in great detail all over the web (see [resource list below](#resource-list)). Most of these resources advise against using the `<picture/>` element for standard images since it’s far more declarative and doesn’t allow the browser to automagically choose an image based on the user’s network and screen resolution. (hint: srcset does this, so use this method when including images you don’t need declarative control over.) If a majority of the web agrees that the `<img/>` tag accompanied with the new srcset and sizes attributes is the most pragmatic solution where does that leave the poor ‘ol `<picture/>` element? 😥

The stand alone `<img/>` and `srcset` method trumps in all cases except art direction and type-switching fallback support. This post simply showcases these two use cases for quick reference and experimentation. For more information on the `<picture/>` element and the responsive images spec, refer to the list of resources below.

## Art direction

The most pragmatic use case for the `<picture/>` element is art direction. The `srcset` and `media` attributes give you full control of serving different images to various viewport sizes. This comes in handy when you need to serve cropped, or different sized images to multiple viewports for art directed media or for readability purposes.


<a class="code-example" href="https://codepen.io/coreybruyere/pen/zqgKxp">Code Example</a>
```html
  <picture>
    <!---[if IE 9]><video style="display: none;"><![endif]-->
    <source srcset="/image-full.jpg" media="(min-width: 1024px)">
    <source srcset="/image-close.jpg" media="(min-width: 768px)">
    <!---[if IE 9]></video><![endif]-->
    <img src="/image-closer.jpg" alt="Image Description"/>
  </picture>
```

*Resize your browser window and notice how cropped and resized versions are served as you resize to a smaller viewport. Notice how declarative the picture method is? Giving it a new media source at different media queries makes for a practical solution for art direction.*

<figure>
  <picture>
    <source srcset="/images/content/5FeYFG7y-twin-peaks-large-min.jpg" media="(min-width: 1024px)"/>
    <source srcset="/images/content/4oLrbMaj-twin-peaks-close-min.jpg" media="(min-width: 768px)"/>
    <img src="/images/content/3KaLyrmw-twin-peaks-closest-min.jpg" alt="Twin Peaks Red Room"/>
  </picture>
  <figcaption>
    <blockquote>
      The picture element is used when you need explicit control
      over which source is shown at set viewport sizes.
    </blockquote>
    <cite>– Picturefill docs</cite>
  </figcaption>
</figure>

## Type switching

The `<picture/>` spec provides a `type` attribute that you can use on any nested `<source/>` element. This provides you with a viable fallback solution for older browser that don’t support new images formats, e.g., `.webp`, `.svg`.


<a class="code-example" href="http://codepen.io/coreybruyere/pen/PNMGPY">Code Example</a>
```html
  <picture>
    <!--[if IE 9]><video style="display: none;"><![endif]-->
    <source srcset="/pattern-example.svg" type="image/svg xml">
    <!--[if IE 9]></video><![endif]-->
    <img src="/pattern-example.png" alt="Image Description"/>
  </picture>
```

<figure>
  <picture>
    <!-- [if IE 9]><video style="display: none;"><![endif]-->
    <source srcset=" /images/content/7aceNmmd-twinpeakspattern.svg" type="image/svg+xml" />
    <!-- [if IE 9]></video><![endif]-->
    <img src="/images/content/HvnaJ1Qj-twinpeakspattern.png" alt="Image Description"/></picture>

  <figcaption>
    <blockquote>The types attribute is used to send an alternate image source format only to browsers that support that format, and a fallback source to browsers that do not. Unlike existing solutions, the picture element makes these negotiations using a single request.
    </blockquote>
    <cite>– Picturefill Docs</cite>
  </figcaption>
</figure>


## Resource list

<ul>
 	<li><a href="http://codepen.io/Tigt/post/when-responsive-images-get-ugly#media-conditions-not-media-queries">When Responsive Images Get Ugly</a></li>
 	<li><a href="http://ericportis.com/posts/2014/srcset-sizes/">Srcset and sizes</a></li>
 	<li><a href="http://blog.cloudfour.com/dont-use-picture-most-of-the-time/">Don’t Use Picture Most of the Time</a></li>
 	<li><a href="http://sarasoueidan.com/blog/svg-picture/">Better SVG Fallback and Art Direction With The picture Element</a></li>
 	<li><a href="https://css-tricks.com/responsive-images-youre-just-changing-resolutions-use-srcset/">Responsive Images: If you’re just changing resolutions, use srcset</a></li>
 	<li><a href="http://www.smashingmagazine.com/2014/05/responsive-images-done-right-guide-picture-srcset/">Responsive Images Done Right: A Guide To <picture> And srcset</picture></a></li>
 	<li><a href="https://usecases.responsiveimages.org/">Use Cases and Requirements for Standardizing Responsive Images</a></li>
 	<li><a href="https://html.spec.whatwg.org/multipage/embedded-content.html">Spec</a></li>
</ul>
