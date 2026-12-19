# 外部工具範例

在下面的範例中，**圖示檔案** 是在 [**外部工具屬性** 對話方塊](../../dlg/tools/properties/index) 中勾選 **自訂圖示** 後，在 **來自此檔案的範例圖示** 中指定的檔案。

- 開啟 **Microsoft Edge**

**命令**: C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

**參數**: "$(Path)"

**初始資料夾**: $(Dir)

**圖示檔案**: C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe

勾選 **儲存檔案**

- 開啟 **檔案總管**

**命令**: %WinDir%\\explorer.exe

**參數**: $(Dir)

**初始資料夾**: $(Dir)

**圖示檔案**: %WinDir%\\explorer.exe

- 開啟 **命令提示符**

**命令**: %WinDir%\\system32\\cmd.exe

**參數**: $(Dir)

**初始資料夾**: $(Dir)

**圖示檔案**: %WinDir%\\system32\\cmd.exe

- 使用 **Visual C++** 編譯

**命令**: %WinDir%\\system32\\cmd.exe

**參數**: /k "C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\VC\\Auxiliary\\Build\\vcvars64.bat"&&cl $(Path)

**初始資料夾**: $(Dir)

**圖示檔案**: C:\\Program Files\\Microsoft Visual Studio\\2022\\Community\\Common7\\IDE\\devenv.exe

勾選 **儲存檔案**

- 運行關聯的程式

**命令**: $(Path)

**參數**:

**初始資料夾**: $(Dir)

**圖示檔案**:

勾選 **儲存檔案**

- 使用 **Google** 搜索游標處的單字或所選文字

**命令**: https://www.google.com/search?q=$(CurText)

**參數**:

**初始資料夾**:

**圖示檔案**:

你可以在**命令**、**參數**和**初始資料夾**中使用以下預定義參數。

$(Path) 檔案的完整路徑名。

$(Dir) 檔案所在的目錄名。

$(Filename) 不帶副檔名的檔案名。

$(Ext) 檔案副檔名。

$(CurLine) 游標所在的邏輯行號。

$(CurText) 如果已選擇則為所選文字，否則為游標處的單字。

你也可以指定環境變數，例如 %WinDir%。
