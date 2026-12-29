# 最初のプラグインを作成する (チュートリアル)

このチュートリアルでは、文書に「Hello World!」を挿入するプラグインを作成します。Visual Studio と、その **C++ によるデスクトップ開発** ワークロードが必要です。無料の Community エディションで十分です。 {{win}}

## プロジェクトを作成する

1. Visual Studio で、C++ の **空のプロジェクト** テンプレートから新しいプロジェクトを作成します。名前は `MyPlugin` にします。
2. [GitHub のプラグイン ライブラリ](https://github.com/Emurasoft/emeditor-plugin-library)から、`plugin.h`、`etlframe.h`、`exports.def` の各ファイルをプロジェクトのフォルダーにコピーします。
3. ツール バーで、プラットフォームを **x64** に変更します。EmEditor は 32 ビット版のプラグインを読み込めません。
4. **プロジェクト** メニューの **プロパティ** を選択します。上部で **すべての構成** と **x64** を選択し、次の設定を変更します。

| ページ | 設定 | 値 |
| --- | --- | --- |
| 全般 | 構成の種類 | ダイナミック ライブラリ (.dll) |
| 全般 | C++ 言語標準 | ISO C++17 標準、またはそれ以降 |
| 詳細 | 文字セット | Unicode 文字セットを使用する |
| リンカー > 入力 | モジュール定義ファイル | `exports.def` |

空のプロジェクトの代わりに **ダイナミックリンク ライブラリ (DLL)** テンプレートを使用する場合は、`dllmain.cpp` を削除してください。`etlframe.h` に `DllMain` 関数が既に含まれているためです。

## ファイルを追加する

ペイントで 16 x 16 ピクセルの小さな画像を作成し、プロジェクトのフォルダーに `icon.bmp` という名前で保存します。白い部分は透明になります。次に、以下の 4 つのファイルをプロジェクトに追加します。

`resource.h`:

```cpp
#define IDS_NAME     101
#define IDS_VERSION  102
#define IDB_ICON     103
```

`MyPlugin.rc`:

```
#include "resource.h"

IDB_ICON BITMAP "icon.bmp"

STRINGTABLE
BEGIN
	IDS_NAME     "My Plug-in"
	IDS_VERSION  "1.0"
END
```

`MyPlugin.h`:

```cpp
#pragma once

#include <windows.h>
#include <windowsx.h>
#include <crtdbg.h>
#include <stdio.h>
#include <string>
#include <vector>
#include "resource.h"

#pragma comment( lib, "shlwapi.lib" )

#ifdef _DEBUG
#define VERIFY(f) _ASSERTE(f)
#else
#define VERIFY(f) ((void)(f))
#endif

#define ETL_FRAME_CLASS_NAME CMyFrame
#include "etlframe.h"

class CMyFrame : public CETLFrame<CMyFrame>
{
public:
	enum {
		_IDS_NAME = IDS_NAME,
		_IDS_MENU = IDS_NAME,
		_IDS_STATUS = IDS_NAME,
		_IDS_VER = IDS_VERSION,
		_USE_LOC_DLL = LOC_USE_PLUGIN_DLL,
		_IDB_BITMAP = IDB_ICON,
		_IDB_16C_24 = IDB_ICON,
		_IDB_TRUE_16_DEFAULT = IDB_ICON,
		_IDB_TRUE_16_HOT = IDB_ICON,
		_IDB_TRUE_16_BW = IDB_ICON,
		_IDB_TRUE_24_DEFAULT = IDB_ICON,
		_IDB_TRUE_24_HOT = IDB_ICON,
		_IDB_TRUE_24_BW = IDB_ICON,
		_MASK_TRUE_COLOR = RGB( 255, 255, 255 ),
		_ALLOW_OPEN_SAME_GROUP = TRUE,
		_ALLOW_MULTIPLE_INSTANCES = TRUE,
		_SUPPORT_EE_PRO = TRUE,
		_USE_CUSTOM_BAR = FALSE,
	};

	void OnCommand( HWND hwndView );
	void OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam );
	BOOL QueryStatus( HWND hwndView, LPBOOL pbChecked );

	BOOL QueryUninstall( HWND hDlg ) { return FALSE; }
	BOOL SetUninstall( HWND hDlg, LPWSTR pszCommand, LPWSTR pszParam ) { return UNINSTALL_FALSE; }
	BOOL QueryProperties( HWND hDlg ) { return FALSE; }
	BOOL SetProperties( HWND hDlg ) { return FALSE; }
	BOOL PreTranslateMessage( HWND hwndView, MSG* pMsg ) { return FALSE; }
	BOOL UseDroppedFiles( HWND hwndView ) { return FALSE; }
	BOOL DisableAutoComplete( HWND hwndView ) { return FALSE; }
	LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam ) { return 0; }
};
```

`MyPlugin.cpp`:

```cpp
#include "MyPlugin.h"

_ETL_IMPLEMENT

void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_InsertW( hwndView, L"Hello World!" );
}

void CMyFrame::OnEvents( HWND hwndView, UINT nEvent, LPARAM lParam )
{
}

BOOL CMyFrame::QueryStatus( HWND hwndView, LPBOOL pbChecked )
{
	*pbChecked = FALSE;
	return TRUE;
}
```

## コードの説明

- `etlframe.h` は小さなフレームワークです。[EmEditor が呼び出す関数](../exports/index)をエクスポートし、その呼び出しを作成したクラスに渡します。`_ETL_IMPLEMENT` マクロは、1 つの `.cpp` ファイルだけに書いてください。
- フレームワークは、ウィンドウごとに `CMyFrame` クラスのオブジェクトを 1 つ作成します。[複数のウィンドウに対応する (チュートリアル)](windows)を参照してください。
- `OnCommand` は、ユーザーがプラグインを選択した時に実行されます。`hwndView` は、文書を表示するビューのウィンドウ ハンドルです。ほとんどの[インライン関数](../macro/index)で必要になります。
- `OnEvents` は、EmEditor でイベントが発生した時に実行されます。[イベントに応答する (チュートリアル)](events)を参照してください。
- `QueryStatus` は、プラグインが有効かどうかと、チェック マークを付けて表示するかどうかを EmEditor に知らせます。
- `enum` の定数は、プラグインの名前、アイコン、その他の属性です。[名前、アイコン、メニューの文字列を設定する (チュートリアル)](appearance)を参照してください。
- その他の関数も必要ですが、中身は空のままでかまいません。

`VERIFY` の定義は重要です。すべての構成で `_ASSERTE(f)` と定義すると、設定を保存する関数がリリース ビルドで何も実行しなくなります。

## ビルドして実行する

1. **ビルド** メニューの **ソリューションのビルド** を選択します。Visual Studio が `MyPlugin.dll` を作成します。
2. EmEditor で、\[プラグイン\] メニューの [\[プラグインの設定\]](../../cmd/tools/customize_plug_ins) を選択します。
3. \[追加\] をクリックし、`MyPlugin.dll` を選択して、\[OK\] をクリックします。
4. \[プラグイン\] メニューの **My Plug-in** を選択します。カーソル位置に「Hello World!」と表示されます。

## 関連項目

- [ビルドとデバッグ (チュートリアル)](build_debug)
- [文字列を取得、変更する (チュートリアル)](text)
- [プラグインとマクロの使い分け](../plugin_or_macro)
- [古いプラグインを更新する (チュートリアル)](update_plugin)
- [マクロをプラグインに書き換える (チュートリアル)](from_macro)
- [サンプル プラグイン](../samples)
- [フレームワークを使用せずにプラグインを作成する (チュートリアル)](no_framework)
- [プラグイン リファレンスの用語](../terms)
- [プラグインに関するよくある質問](../faq)
- [短くて便利なプラグインの例 (チュートリアル)](recipes)
- [コマンド ラインからビルドする (チュートリアル)](command_line)
- [AI を使用してプラグインを作成する (チュートリアル)](with_ai)
