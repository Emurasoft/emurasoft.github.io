# 在網路上搜尋單字

您可以新增一個按鈕，用來在網路上搜尋游標處的單字。結果會在網頁瀏覽器中開啟。

## 新增工具

1. 在 **工具** 功能表中選擇 **外部工具**，然後選擇 [**自訂工具**](../../cmd/tools/customize_tools)。
2. 按一下 **新增**。
3. 在 **標題** 中輸入名稱，例如「搜尋網路」。
4. 在 **命令** 中輸入下列其中一個網址：

| 網站 | **命令** |
| --- | --- |
| Google | `https://www.google.com/search?q=$(CurText)` |
| Bing | `https://www.bing.com/search?q=$(CurText)` |
| Wikipedia | `https://zh.wikipedia.org/w/index.php?search=$(CurText)` |

5. 按一下 **確定**。

`$(CurText)` 是選取的文字。如果沒有選取文字，則為游標處的單字。

## 進行搜尋

1. 按一下單字，或選取多個單字。
2. 在 **工具** 功能表中選擇 **外部工具**，然後選擇您的工具名稱。

若要改用按鈕，請在 **檢視** 功能表中選擇 **工具列**，然後選擇 [**外部工具**](../../cmd/view/show_tools_bar)。您也可以為該工具指派[鍵盤快速鍵](../customize/usage_keyboard)。

## 在 EmEditor 中搜尋網路

1. 在 **檢視** 功能表中，選擇 [**網頁瀏覽器**](../../cmd/view/view_web)。{{pro}}
2. 在網址列中輸入單字，然後按 **Enter** 鍵。

若要使用其他搜尋網站，請在 **自訂** 對話方塊的 [**網頁瀏覽器** 頁面](../../dlg/customize/web/index)上變更 **搜尋**。

## 另請參閱

- [使用外部工具](../customize/tools_external)
- [開啟文件中的連結](../view/view_link)
- [使用與 AI 聊天外掛程式](../plugin/plugin_chat_with_ai)
