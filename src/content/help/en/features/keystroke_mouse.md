# Sending Keystrokes and Mouse Operations to Other Applications {{win}}

A macro can send keystrokes and mouse operations to other applications with the [`SendKeys` method](../macro/shell/send_keys) of the [`Shell` Object](../macro/shell/index). This capability allows you to automate certain tasks on the desktop, in the browser, or in your favorite applications. Developers can also use it to test applications.

The [`Window` Object](../macro/window/index) includes properties that tell almost everything about a window, and the [`Windows` Collection](../macro/windows/index) enumerates the top-level windows, or the child windows of a certain window. The [`Shell` Object](../macro/shell/index) can also enumerate or find top-level windows.

EmEditor does not record keystrokes and mouse operations in other applications. You write this part of the macro yourself.
