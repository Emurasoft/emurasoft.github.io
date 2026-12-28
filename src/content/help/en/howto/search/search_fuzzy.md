# To Find Text with Different Spellings

Fuzzy matching finds text that is similar to what you type. For example, "color" also finds "colour", and "cafe" also finds "café". {{pro}}

1. On the **Search** menu, select [**Find**](../../cmd/search/edit_find).
2. In **Find**, type the text.
3. Select **Fuzzy matching**.
4. In the **Fuzzy Matching Options** dialog box, select what to ignore, and click **OK**.
5. Click **Find Next**.

To open the options again, click the **...** button beside **Fuzzy matching**.

| To do this | Select |
| --- | --- |
| Find words with typing errors | **Match similar strings** |
| Ignore accents | **Ignore nonspacing combining characters, such as diacritics, dakuten, and handakuten** |
| Ignore the width of Japanese characters | **Do not differentiate between half-width and full-width characters** |
| Treat hiragana and katakana as the same | **Do not differentiate between Hiragana and Katakana characters** |

## If the Search Finds Too Much or Too Little

In the same dialog box, change these settings under **Match similar strings**.

- **Similarity level**: a higher percentage finds only text that is more similar.
- **Max edit distance**: the number of characters that can be different.

You can also use fuzzy matching in **Replace**, **Find in Files**, and **Advanced Filter**.

## See Also

- [**Fuzzy Matching Options** dialog box](../../dlg/fuzzy_options/index)
- [To Find a Text String](search_find)
- [To Show Only the Lines You Need (Filter)](search_filter)
