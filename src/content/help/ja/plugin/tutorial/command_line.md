# コマンド ラインからビルドする (チュートリアル)

プラグインは、Visual Studio のウィンドウを開かなくてもビルドできます。コードを EmEditor や Visual Studio Code で書く場合、AI アプリにプロジェクトの作業をさせる場合、サーバーで各バージョンをビルドする場合に便利です。 {{win}}

どの例でも、[最初のプラグインを作成する (チュートリアル)](first_plugin)で作成したファイル `MyPlugin.cpp`、`MyPlugin.h`、`MyPlugin.rc`、`resource.h`、`icon.bmp`、`plugin.h`、`etlframe.h`、`exports.def` を使用します。

## 必要なもの

Visual Studio、または **Build Tools for Visual Studio** だけを、**C++ によるデスクトップ開発** ワークロードを選択してインストールします。これには、コンパイラ、MSBuild、CMake が含まれています。

次に、スタート メニューから **x64 Native Tools Command Prompt** を開きます。このウィンドウでは、コンパイラのコマンドを使用できます。通常のコマンド プロンプトでは、コマンドが見つからないか、EmEditor が読み込めない 32 ビットの DLL が作成されます。

## コンパイラを使用する

プロジェクトのフォルダーで次の 2 つのコマンドを実行すると、`MyPlugin.dll` が作成されます。プロジェクト ファイルは必要ありません。

```text
rc MyPlugin.rc
cl /LD /MT /O2 /EHsc /std:c++17 /utf-8 /DUNICODE /D_UNICODE MyPlugin.cpp MyPlugin.res user32.lib advapi32.lib shell32.lib /link /DEF:exports.def
```

| オプション | 意味 |
| --- | --- |
| /LD | DLL を作成します。 |
| /MT | Visual C++ 再頒布可能パッケージがないコンピューターでも、DLL が動作するようにします。 |
| /O2 | 高速なコードを作成します。 |
| /EHsc | C++ の例外を使用できるようにします。 |
| /utf-8 | ファイルのエンコードが UTF-8 であることを示します。 |
| /DUNICODE /D\_UNICODE | Unicode 文字セットを使用します。 |
| /DEF:exports.def | EmEditor が呼び出す関数をエクスポートします。 |

プラグインで Windows の関数をさらに使用する場合は、`gdi32.lib` などのファイルをリンカーに追加で指定する必要があることがあります。必要なファイルの名前は、Microsoft Learn の各関数のページに書かれています。

## Visual Studio のプロジェクトを使用する

Visual Studio のプロジェクトが既にある場合は、MSBuild でビルドします。

```text
msbuild MyPlugin.sln /p:Configuration=Release /p:Platform=x64
```

ソリューションが新しい形式の場合、名前は `MyPlugin.slnx` です。DLL は、`x64\Release` フォルダーに作成されます。

## CMake を使用する

CMake は、短いテキスト ファイルからプロジェクトを作成します。次の内容を、プロジェクトのフォルダーに `CMakeLists.txt` という名前で保存します。

```cmake
cmake_minimum_required( VERSION 3.20 )
project( MyPlugin LANGUAGES CXX RC )

add_library( MyPlugin SHARED MyPlugin.cpp MyPlugin.rc exports.def )
target_compile_features( MyPlugin PRIVATE cxx_std_17 )
target_compile_definitions( MyPlugin PRIVATE UNICODE _UNICODE )
target_compile_options( MyPlugin PRIVATE /utf-8 )
set_target_properties( MyPlugin PROPERTIES MSVC_RUNTIME_LIBRARY "MultiThreaded$<$<CONFIG:Debug>:Debug>" )
```

次に、以下のコマンドを実行します。

```text
cmake -S . -B build -A x64
cmake --build build --config Release
```

最初のコマンドは、`build` フォルダーに Visual Studio のプロジェクトを作成します。実行するのは一度だけです。2 番目のコマンドは、`build\Release\MyPlugin.dll` をビルドします。コードを変更するたびに実行してください。デバッグ版をビルドするには、`Release` を `Debug` に変更します。

`.cpp` ファイルを追加した場合は、そのファイルを `add_library` の行に追加して、もう一度ビルドしてください。

## Visual Studio Code を使用する

1. Microsoft の拡張機能 **C/C++** と **CMake Tools** をインストールします。
2. `CMakeLists.txt` があるフォルダーを開きます。
3. コマンド パレットから **CMake: Build** を実行します。キットの選択を求められた場合は、末尾が **amd64** のキットを選択します。

F5 キーを押して EmEditor をデバッガーで起動するには、次の内容を `.vscode\launch.json` という名前で保存します。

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

[\[プラグインの設定\]](../../cmd/tools/customize_plug_ins)で、デバッグ版の DLL を一度だけ追加します。起動した EmEditor は DLL を使用しているため、もう一度ビルドする前に閉じてください。

## ビルドとテストを一度に行う

バッチ ファイルを使用すると、プラグインをビルドした後、続けて[プラグインを自動的にテストする (チュートリアル)](auto_test)のテスト用マクロを実行できます。`&&` を使用すると、前のコマンドが成功した場合だけ、次のコマンドが実行されます。

```text
cmake --build build --config Release && "C:\Program Files\EmEditor\EmEditor.exe" /sp /mf "C:\Projects\MyPlugin\test.jsee"
```

CMake の 2 つのコマンドは、Build Tools がインストールされていれば、各バージョンを自動的にビルドするサーバーでも使用できます。テストを実行するには、そのコンピューターに EmEditor Professional が必要です。

## 関連項目

- [ビルドとデバッグ (チュートリアル)](build_debug)
- [プラグインを自動的にテストする (チュートリアル)](auto_test)
- [プラグインをほかの人と共有する (チュートリアル)](share)
- [AI を使用してプラグインを作成する (チュートリアル)](with_ai)
