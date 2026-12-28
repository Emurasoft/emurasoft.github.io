# 使用外部工具

外部工具是從 EmEditor 啟動的其他程式，例如網頁瀏覽器或編譯器。EmEditor 可以將目前檔案的名稱或選取的文字傳遞給它。

1. 在 **工具** 功能表中選擇 **外部工具**，然後選擇 [**自訂工具**](../../cmd/tools/customize_tools)。
2. 按一下 **新增**。
3. 在 **標題** 中輸入名稱。
4. 在 **命令** 中指定程式。若要選擇檔案，請按一下 **...** 按鈕。
5. 在 **參數** 中，指定要傳遞給程式的內容。按一下 **\>** 按鈕可以插入項目，例如檔案的路徑。
6. 如果程式會讀取檔案，請勾選 **儲存檔案**，讓 EmEditor 先儲存您的變更。
7. 若要在 EmEditor 中檢視程式的輸出，請勾選 **在輸出列中顯示**。
8. 按一下 **確定**。

若要執行工具，請在 **工具** 功能表的 **外部工具** 中選擇其名稱。若要以按鈕的形式顯示工具，請在 **檢視** 功能表中選擇 **工具列**，然後選擇 [**外部工具**](../../cmd/view/show_tools_bar)。

如果使用輸出列的工具一直沒有結束，請按 **Ctrl+Break**。{{win}}

## 範例

這些範例適用於 Windows。在 Mac 上，請參閱[Mac 上的檔案、資料夾與權限](../mac/mac_files_permissions)。

| 工具 | **命令** | **參數** | **儲存檔案** |
| --- | --- | --- | --- |
| Microsoft Edge | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` | `"$(Path)"` | 勾選 |
| 在檔案所在的資料夾中開啟命令提示字元 | `%WinDir%\system32\cmd.exe` | `/k cd /d "$(Dir)"` | |
| Python | `py.exe` | `"$(Path)"` | 勾選 |
| Visual C++ | `%WinDir%\system32\cmd.exe` | `/k ""C:\Program Files\Microsoft Visual Studio\2022\Community\VC\Auxiliary\Build\vcvars64.bat" && cl "$(Path)""` | 勾選 |
| Windows 用來開啟該檔案的程式 | `$(Path)` | | 勾選 |
| 用 Google 搜尋選取的文字 | `https://www.google.com/search?q=$(CurText)` | | |

若要在檔案所在的資料夾中執行程式，請在 **初始資料夾** 中輸入 `$(Dir)`。

對於 Python，若要在 EmEditor 中檢視結果，請同時勾選 **在輸出列中顯示**。

## 可以使用的參數 {#arguments}

| 參數 | 含義 |
| --- | --- |
| `$(Path)` | 檔案的路徑 |
| `$(Dir)` | 檔案所在的資料夾 |
| `$(Filename)` | 不含副檔名的檔案名稱 |
| `$(FilenameEx)` | 包含副檔名的檔案名稱 |
| `$(Ext)` | 副檔名 |
| `$(SelText)` | 選取的文字 |
| `$(CurText)` | 選取的文字；如果沒有選取文字，則為游標處的單字 |
| `$(SelOrDoc)` | 選取的文字；如果沒有選取文字，則為整個文件 |
| `$(WordText)` | 游標處的單字 |
| `$(LineText)` | 游標所在的行 |
| `$(DocText)` | 整個文件 |
| `$(CurLine)`、`$(CurCol)` | 游標的行號和欄號 |
| `$(Lines)` | 行數 |
| `$(FirstLine)` | 文件的第一行 |
| `$(ActiveString)` | 游標處顯示為連結或彩色的字串 |
| `$(CsvColumns)` | CSV 的欄數 |
| `$(TabSize)`、`$(IndentSize)` | 定位點大小和縮排大小 |
| `$(Clipboard)` | 剪貼簿中的文字 |
| `$(AppDir)`、`$(AppDrive)` | EmEditor 所在的資料夾和磁碟機 |
| `$(AppVersion)` | EmEditor 的版本 |

您也可以使用環境變數，例如 `%WinDir%`。

## 另請參閱

- [**外部工具屬性** 對話方塊](../../dlg/tools/properties/index)
- [跳至另一個檔案中的某一行](../edit/edit_tagjump)
- [在網路上搜尋單字](../search/search_web)
