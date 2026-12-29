# 範例外掛程式

Emurasoft 在 GitHub 上公開了多個外掛程式的原始程式碼。這些範例採用 MIT 授權，因此您可以在自己的外掛程式中使用這些程式碼。 {{win}}

## 應該閱讀哪個範例

| 範例 | 外掛程式的功能 | 可以學到的內容 |
| --- | --- | --- |
| [HelloWorld](https://github.com/Emurasoft/HelloWorld) | 插入文字 | 使用框架的最小專案 |
| [OpenDocuments](https://github.com/Emurasoft/OpenDocuments) | 在自訂列中列出已開啟的文件 | 包含清單檢視、圖示和內容功能表的自訂列 |
| [Search](https://github.com/Emurasoft/Search) | 尋找文件中所有符合的字串，並在自訂列中列出 | 使用規則運算式搜尋，並在事件傳送時更新結果 |
| [WordCount](https://github.com/Emurasoft/WordCount) | 計算字元、單字、行，以及符合規則運算式的字串的數目 | 自訂列中的清單檢視，以及用於設定的對話方塊 |
| [CharacterCount](https://github.com/Emurasoft/CharacterCount) | 計算字元數 | 設定，以及使用 GoogleTest 的測試 |
| [HTMLBar](https://github.com/Emurasoft/HTMLBar) | 新增可插入 HTML 標籤的工具列 | 使用者可以自訂的工具列 |

部分範例比本網站的教學更舊。如果範例和教學以不同的方式完成同一項工作，請優先採用教學中的方式。

## 建置範例

1. 安裝 Visual Studio，並包含 **使用 C++ 的桌面開發** 工作負載。
2. 下載存放庫，並開啟其方案檔 (`.sln`)。如果程式庫的資料夾是空的，請執行 `git submodule update --init --recursive`。
3. 如果 Visual Studio 找不到舊版本的工具，請在 **專案** 功能表中選擇 **重定方案目標**。
4. 選擇 **x64** 平台，然後建置方案。
5. 使用 [**自訂外掛程式**](../cmd/tools/customize_plug_ins) 新增 DLL 檔案。

## 您自己的專案

請不要從大型範例開始。請建立[您的第一個外掛程式 (教學)](tutorial/first_plugin)的專案，然後從範例複製個別的部分。

如果要公開您的外掛程式，請參閱[與其他人共用外掛程式 (教學)](tutorial/share)。

## 另請參閱

- [外掛程式教學](tutorial/index)
- [如何建立 EmEditor 外掛程式 (英文)](https://github.com/Emurasoft/tutorial)
- [外掛程式程式庫檔案](https://github.com/Emurasoft/emeditor-plugin-library)
- [外掛程式的常見問題](faq)
- [實用的簡短外掛程式 (教學)](tutorial/recipes)
