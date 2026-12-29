# Support for JavaScript or VBScript (Features)

EmEditor does not have a macro language of its own. Macros use JavaScript or VBScript, so you can use what you know from web pages or Windows scripts. If you do not know these languages, you can [record a macro](../tutorial/tutorial_record), and change it later.

| | JavaScript | VBScript {{win}} |
| --- | --- | --- |
| File extension | `.jsee` | `.vbee` |
| Windows | Yes | Yes, until Microsoft removes VBScript |
| Mac | Yes | No |

We recommend JavaScript for new macros. Microsoft has deprecated VBScript and plans to remove it from a future version of Windows. To change an old macro, see [Change a VBScript Macro to JavaScript (Tutorial)](../tutorial/tutorial_vbscript).

On Windows, JavaScript macros can run on two engines. See [JScript and V8 (Features)](engines).
