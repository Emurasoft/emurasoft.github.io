# To Show Emoji in Color and Make Text Clearer {{win}}

If letters look thin or blurred, or if emoji are black and white, check how EmEditor draws the text.

1. On the **Tools** menu, select [**Customize**](../../cmd/tools/common_settings), and open the [**Text Rendering** page](../../dlg/customize/text_rendering/index). {{pro}}
2. Select **Use DirectWrite**.
3. To show emoji in color, select **Use color fonts**.
4. Click **OK**.

You can see each change in the document before you click **OK**.

In EmEditor Free, select [**Use DirectWrite**](../../cmd/view/use_directwrite) on the **View** menu.

## To Make the Text Sharper

1. On the same page, clear **Auto-detect settings**.
2. In **Anti-aliasing mode**, try **ClearType** and **Grayscale**.
3. To change how sharp the letters are, move **Contrast**.

To return to the original settings, click **Reset**.

## If Some Characters Are Shown as Boxes

The font does not contain these characters. Add another font for them:

1. On the same page, click **Add** next to **Fallback fonts**.
2. Select a font that has the characters, and click **OK**.

EmEditor uses your usual font first, and then the fonts in the list from the top.

These settings do not change the printed text.

## See Also

- [To Change Fonts](view_font)
- [To Change Colors](view_color)
- [To Change the Encoding of a File](../file/file_encoding)
