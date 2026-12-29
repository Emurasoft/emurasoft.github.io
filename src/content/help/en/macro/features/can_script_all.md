# Macros That Can Define Most Operations in EmEditor (Features)

A macro can do almost everything that you do in EmEditor. The macros use the Document Object Model (DOM) of EmEditor, which has dozens of objects with hundreds of properties and methods:

| Object | What a macro can do with it |
| --- | --- |
| [`Selection`](../selection/index) | Read, change, find, and replace text, and move the cursor |
| [`Document`](../document/index) | Read lines and cells, sort, filter, and save |
| [`Editor`](../editor/index) | Open files, compare documents, search files, and run commands |
| [`Window`](../window/index) | Show messages and menus, and scroll |
| [`Config`](../config/index) | Read and change the settings of a configuration |
| [`Shell`](../shell/index) | Run other programs, and work with other windows |

If there is no method for a task, a macro can run any [command](../../cmd/index) of EmEditor. See [Run a Command of EmEditor (Tutorial)](../tutorial/tutorial_command).

To find the method for a task, see [Find the Right Method (Tutorial)](../tutorial/tutorial_tasks).
