# 從命令列建置 (教學)

不需要 Visual Studio 的視窗也可以建置外掛程式。如果您在 EmEditor 或 Visual Studio Code 中撰寫程式碼、讓 AI 應用程式處理專案，或由伺服器建置每個版本，這會很有用。 {{win}}

所有範例都使用[您的第一個外掛程式 (教學)](first_plugin)的檔案：`MyPlugin.cpp`、`MyPlugin.h`、`MyPlugin.rc`、`resource.h`、`icon.bmp`、`plugin.h`、`etlframe.h` 和 `exports.def`。

## 需要的項目

請安裝 Visual Studio，或只安裝 **Build Tools for Visual Studio**，並選擇 **使用 C++ 的桌面開發** 工作負載。其中包含編譯器、MSBuild 和 CMake。

然後從 [開始] 功能表開啟 **x64 Native Tools Command Prompt**。在這個視窗中，可以使用編譯器的命令。在一般的命令提示字元中，無法使用這些命令，或者會建置 EmEditor 無法載入的 32 位元 DLL。

## 使用編譯器

在專案的資料夾中執行以下兩個命令，就會建立 `MyPlugin.dll`。不需要專案檔。

```text
rc MyPlugin.rc
cl /LD /MT /O2 /EHsc /std:c++17 /utf-8 /DUNICODE /D_UNICODE MyPlugin.cpp MyPlugin.res user32.lib advapi32.lib shell32.lib /link /DEF:exports.def
```

| 選項 | 意義 |
| --- | --- |
| /LD | 建立 DLL。 |
| /MT | DLL 在其他電腦上不需要 Visual C++ 可轉散發套件即可運作。 |
| /O2 | 產生快速的程式碼。 |
| /EHsc | 允許使用 C++ 例外狀況。 |
| /utf-8 | 檔案使用 UTF-8。 |
| /DUNICODE /D\_UNICODE | Unicode 字元集 |
| /DEF:exports.def | 匯出 EmEditor 呼叫的函式。 |

如果外掛程式使用更多 Windows 函式，連結器可能需要其他檔案，例如 `gdi32.lib`。Microsoft Learn 的函式頁面會註明所需的檔案。

## 使用 Visual Studio 的專案

如果已經有 Visual Studio 的專案，請使用 MSBuild 建置：

```text
msbuild MyPlugin.sln /p:Configuration=Release /p:Platform=x64
```

如果方案使用新的格式，檔案名稱是 `MyPlugin.slnx`。DLL 位於 `x64\Release` 資料夾中。

## 使用 CMake

CMake 會根據簡短的文字檔案建立專案。請將以下文字以 `CMakeLists.txt` 的名稱儲存在專案的資料夾中：

```cmake
cmake_minimum_required( VERSION 3.20 )
project( MyPlugin LANGUAGES CXX RC )

add_library( MyPlugin SHARED MyPlugin.cpp MyPlugin.rc exports.def )
target_compile_features( MyPlugin PRIVATE cxx_std_17 )
target_compile_definitions( MyPlugin PRIVATE UNICODE _UNICODE )
target_compile_options( MyPlugin PRIVATE /utf-8 )
set_target_properties( MyPlugin PROPERTIES MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>" )
```

然後執行下列命令：

```text
cmake -S . -B build -A x64
cmake --build build --config Release
```

第一個命令會在 `build` 資料夾中建立 Visual Studio 的專案。這個命令只需要執行一次。第二個命令會建置 `build\Release\MyPlugin.dll`。請在每次變更之後執行。若要建置偵錯版本，請將 `Release` 取代為 `Debug`。

如果新增了 `.cpp` 檔案，請將其加入 `add_library` 這一行，然後重新建置。

## 在 Visual Studio Code 中

1. 安裝 Microsoft 的 **C/C++** 和 **CMake Tools** 擴充功能。
2. 開啟包含 `CMakeLists.txt` 的資料夾。
3. 從命令選擇區執行 **CMake: Build**。如果需要選擇套件 (kit)，請選擇名稱以 **amd64** 結尾的套件。

若要按 F5 在偵錯工具中啟動 EmEditor，請將以下文字儲存為 `.vscode\launch.json`：

```json
{
	"version": "0.2.0",
	"configurations": [
		{
			"name": "EmEditor",
			"type": "cppvsdbg",
			"request": "launch",
			"program": "C:\\Program Files\\EmEditor\\EmEditor.exe",
			"args": [ "/sp" ],
			"cwd": "${workspaceFolder}"
		}
	]
}
```

請使用 [**自訂外掛程式**](../../cmd/tools/customize_plug_ins) 新增偵錯版本的 DLL。這個步驟只需要執行一次。再次建置之前，請關閉這個 EmEditor，因為它正在使用 DLL。

## 一次完成建置和測試

批次檔可以建置外掛程式，然後執行[自動測試外掛程式 (教學)](auto_test)的測試巨集。使用 `&&` 時，只有在前一個命令成功時，才會執行下一個命令。

```text
cmake --build build --config Release && "C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

在自動建置每個版本的伺服器上，如果已安裝 Build Tools，也可以使用 CMake 的這兩個命令。若要執行測試，該電腦上必須有 EmEditor Professional。

## 另請參閱

- [建置和偵錯 (教學)](build_debug)
- [自動測試外掛程式 (教學)](auto_test)
- [與其他人共用外掛程式 (教學)](share)
- [使用 AI 撰寫外掛程式 (教學)](with_ai)
