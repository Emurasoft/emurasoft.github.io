# To Check Spelling

EmEditor can check your spelling while you type, in plain text and in source code. Misspelled words are underlined in red.

![JavaScript code with misspelled words underlined in red](../../images/howto_spell.webp)

## To turn on spell checking

On the **Edit** menu, select **Spelling** \> [**Check Spelling**](../../cmd/edit/spell_toggle). EmEditor remembers this setting for each configuration, so you can check the spelling in text files and leave it off in log files, for example.

## To correct a word

Right-click an underlined word, and select one of these commands:

- A suggestion at the top of the menu replaces the word.
- **Ignore All** ignores the word until you exit EmEditor.
- **Add to Dictionary** adds the word to your own dictionary, so that EmEditor always accepts it.

To go to the [next misspelling](../../cmd/edit/spell_next), press **Ctrl+M** (**⌘;** on the Mac). To go to the [previous one](../../cmd/edit/spell_prev), press **Ctrl+Shift+M** (**⌥⌘;** on the Mac).

## To choose which parts are checked

On the **Edit** menu, select **Spelling** \> **Check Spelling in**, and select the parts, such as **Comments** or [**Strings Enclosed in Double Quotation Marks**](../../cmd/edit/spell_double_quotes).

You can also set them on the [**Spelling** page](../../dlg/properties/spell/index) of configuration properties. To check each part of a name such as `getOrderMessage` as a separate word, select **Support camel case** there.

## To check another language

EmEditor for Windows includes a U.S. English dictionary, and you can add dictionaries for other languages. See [To add a dictionary](../../cmd/edit/spell_dictionary#to-add-a-dictionary) for the steps.

To switch to another dictionary, select **Spelling** \> **Dictionaries** on the **Edit** menu, and select the dictionary. EmEditor uses one dictionary at a time.

EmEditor for Mac uses the spelling checker of macOS and its dictionaries.

## See Also

- [**Spelling** page](../../dlg/properties/spell/index)
- [**Edit** commands](../../cmd/edit/index)
