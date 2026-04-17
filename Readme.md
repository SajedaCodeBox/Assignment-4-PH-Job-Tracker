<!-- 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll? -->
Difference between getElementById, getElementsbByClassName and querySelector / querySelectorAll is-

getElementById-
By using getElementById we can get only one specific item.

getElementsByClassName-
By using getElementsByClassName we can get many items by the same class name.

querySelector-
Suppose we have a container and there is many item so the the querySelector only get the first one.

querySelectorAll-
By using this we can get many items  by using class name but we have to use (".") .



<!-- 2. How do you create and insert a new element into the DOM? -->

To create a new element we use "createElement" and to insert a new element we used "appendChild"


<!-- 3. What is Event Bubbling? And how does it work? -->
First the child element go to its parent element then the parent element go to its parent element in the up . It's happen continiusly until the goal is fulfilled.

<!-- 4. What is Event Delegation in JavaScript? Why is it useful? -->

suppose we have a div and there are many elements inside this div. So,
by using Event Delegation we can get any of the element inside the div and we can process the each element from this div .If we select any of the element from this the whole div will be selected.It makes the function easier.

<!-- 5. What is the difference between preventDefault() and stopPropagation() methods? -->

preventDefault()-
Suppose, I clicked on a link in a browser it will not take me to the new tab.

stopPropagation()-
Suppose, I click on this it will give me the output of this id only.
