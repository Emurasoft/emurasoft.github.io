# Sample Plug-ins

Emurasoft publishes the source code of several plug-ins on GitHub. The license of the samples is the MIT license, so you can use the code in your own plug-ins. {{win}}

## Which Sample Should I Read?

| Sample | What the plug-in does | What you can learn |
| --- | --- | --- |
| [HelloWorld](https://github.com/Emurasoft/HelloWorld) | Inserts a text | The smallest project with the framework |
| [OpenDocuments](https://github.com/Emurasoft/OpenDocuments) | Lists the open documents in a bar | A custom bar with a list view, icons, and a shortcut menu |
| [Search](https://github.com/Emurasoft/Search) | Finds all matches in the document, and lists them in a bar | Search with regular expressions, and update the results at events |
| [WordCount](https://github.com/Emurasoft/WordCount) | Counts characters, words, lines, and the matches of regular expressions | A list view in a custom bar, and dialog boxes for the settings |
| [CharacterCount](https://github.com/Emurasoft/CharacterCount) | Counts the characters | Settings, and tests with GoogleTest |
| [HTMLBar](https://github.com/Emurasoft/HTMLBar) | Adds a toolbar that inserts HTML tags | A toolbar that the user can customize |

Some samples are older than the tutorials on this site. If a sample and a tutorial do the same task in a different way, prefer the tutorial.

## Build a Sample

1. Install Visual Studio with the workload **Desktop development with C++**.
2. Download the repository, and open its solution file (`.sln`). If the folder of a library is empty, run `git submodule update --init --recursive`.
3. If Visual Studio does not find the tools of an older version, select **Retarget solution** on the **Project** menu.
4. Select the platform **x64**, and build the solution.
5. Add the DLL file with [**Customize Plug-ins**](../cmd/tools/customize_plug_ins).

## Your Own Project

Do not begin with a large sample. Create the project of [Your First Plug-in (Tutorial)](tutorial/first_plugin), and copy single parts from the samples.

If you want to publish your plug-in, see [Sharing a Plug-in (Tutorial)](tutorial/share).

## See Also

- [Plug-in Tutorials](tutorial/index)
- [How to Create Plug-ins for EmEditor](https://github.com/Emurasoft/tutorial)
- [Plug-in library files](https://github.com/Emurasoft/emeditor-plugin-library)
- [Frequently Asked Questions about Plug-ins](faq)
- [Useful Short Plug-ins (Tutorial)](tutorial/recipes)
