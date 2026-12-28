# 只顯示所需的行（篩選）

在 **篩選** 工具列中輸入字串，EmEditor 就會只顯示包含該字串的行。其他行只是被隱藏，並沒有被刪除。

篩選功能需要 EmEditor Professional。

![只顯示 Country 欄中包含 Germany 的列的 CSV 檔案](../../images/howto_filter.webp)

## 篩選文件

1. 在 **搜尋** 功能表中選擇 [**篩選**](../../cmd/search/focus_filter_bar)，或按 **Ctrl+Shift+D**（Mac 上為 **⇧⌘D**）。
2. 在 **篩選** 方塊中輸入字串。結果會隨著輸入而變化。在快速檢視模式中，請按 **Enter** 鍵開始篩選。
3. 在 CSV 模式中，您可以在篩選方塊旁邊的清單中選擇一欄，只搜尋該欄。

若要返回文件，請按 **Esc** 鍵。篩選會繼續生效。

若要重新顯示所有行，請按一下 **篩選** 工具列上的 ![中止](../../images/abort.webp) [**中止**](../../cmd/search/filterbar_abort)。

## 依文件中的單字篩選

選取一個單字，以滑鼠右鍵按一下它，然後選擇下列命令之一：

- [**篩選**](../../cmd/edit/filter_word) 只顯示包含該單字的行。
- [**篩選除外**](../../cmd/edit/filter_out_word) 隱藏包含該單字的行。
- [**在欄中篩選**](../../cmd/edit/filter_column) 和 [**在欄中篩選除外**](../../cmd/edit/filter_out_column) 只在 CSV 文件的目前欄中執行同樣的操作。

若要將條件加入目前的篩選，請在選擇命令時按住 **Shift** 鍵。

## 變更比對方式

使用 **篩選** 工具列上的下列按鈕：

| 按鈕 | 作用 |
| --- | --- |
| ![使用規則運算式](../../images/find_reg_exp.webp) [**使用規則運算式**](../../cmd/search/filterbar_reg_exp) | 搜尋[規則運算式](search_regexp)。 |
| ![使用數字範圍](../../images/use_number_range.webp) [**使用數字範圍**](../../cmd/search/filterbar_number_range) | 搜尋[數字、日期或時間的範圍](number_range_syntax)。例如，`[1000,]` 符合 1,000 或更大的數字。 |
| ![模糊比對](../../images/fuzzy.webp) [**模糊比對**](../../cmd/search/filterbar_fuzzy) | 也會符合略有不同的字串。 |
| ![大小寫須相符](../../images/find_case.webp) [**大小寫須相符**](../../cmd/search/filterbar_case) | 區分大寫和小寫字母。 |
| ![整個字串需符合](../../images/filterbar_whole_string.webp) [**整個字串需符合**](../../cmd/search/filterbar_whole_string) | 只有當整行或所選欄的整個儲存格與字串相同時才符合。 |
| ![負向](../../images/filterbar_negative.webp) [**負向**](../../cmd/search/filterbar_negative) | 隱藏符合的行，而不是顯示它們。 |
| ![僅書籤行](../../images/bookmarked_lines_only.webp) [**僅書籤行**](../../cmd/search/filterbar_bookmarked_only) | 只顯示有書籤的行。 |

## 顯示符合行的前後內容

在 **篩選** 工具列的右端，選擇在每個符合的行上方和下方額外顯示的行數。這對記錄檔很有用，因為錯誤的原因往往就在它前面的幾行中。

## 組合多個條件

1. 按一下 **篩選** 工具列上的 ![進階篩選](../../images/filterbar_advanced.webp) [**進階篩選**](../../cmd/search/filterbar_advanced)。
2. 按一下 **新增**，輸入字串，然後選擇欄和選項。對每個條件重複此操作。
3. 若要顯示符合此條件或符合前面條件的行，請勾選 **與前一個條件做邏輯或 (OR) 運算**。否則，只會顯示同時符合兩者的行。
4. 按一下 **篩選**。

條件會從上到下依次組合。有關所有選項，請參閱 [**進階篩選** 對話方塊](../../dlg/advanced_filter/index)。

例如，下列條件會顯示來自日本或德國、金額為 1,000 或更多的訂單：

| 尋找 | 欄 | 選項 |
| --- | --- | --- |
| `Japan` | Country | |
| `Germany` | Country | **與前一個條件做邏輯或 (OR) 運算** |
| `[1000,]` | Total | **數字範圍** |

若要用很長的字串清單進行篩選，請將這些字串儲存為文字檔，每行一個字串，然後將該檔案從檔案總管拖曳到對話方塊的清單中。

## 使用篩選出的行

- 若要將篩選出的行複製到新文件，請按一下 **篩選** 工具列上的 ![擷取所有行](../../images/extract_all.webp) 按鈕，然後選擇 [**擷取所有行**](../../cmd/search/filterbar_extract)。若只要複製符合的字串，請選擇 [**擷取符合字串**](../../cmd/search/filterbar_extract_matches)。
- 若要為篩選出的行設定書籤，請按一下 ![全設為書籤](../../images/bookmark_all.webp) [**全設為書籤**](../../cmd/search/filterbar_bookmark)。取消篩選後，書籤仍會保留。
- 若只要變更篩選出的行，請使用 [**全部取代**](search_replace)，或直接編輯這些行。預設情況下，會阻止新增、刪除或合併行的變更，以免誤改隱藏的行。若要允許這些變更，請關閉 ![阻止對多行進行修改](../../images/blockmultilinechanges.webp) [**阻止對多行進行修改**](../../cmd/search/filterbar_limit)。

## 提示

- 在快速檢視模式中，您可以篩選巨型檔案，但在套用篩選時無法編輯文件。
- 若要顯示或隱藏 **篩選** 工具列，請選擇 **檢視** \> **工具列** \> [**篩選**](../../cmd/view/show_filter_bar)。

## 另請參閱

- [**搜尋** 命令](../../cmd/search/index)
- [尋找一個文字字串](search_find)
- [檢視和編輯 CSV 檔案](../edit/edit_csv)
- [將所有符合項目複製到新文件](search_extract)
- [尋找某個範圍內的數字或日期](search_number)
