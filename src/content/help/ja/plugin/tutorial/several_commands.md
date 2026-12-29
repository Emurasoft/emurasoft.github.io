# 1 つのプラグインに複数のコマンドを用意する (チュートリアル)

EmEditor は、プラグインごとに 1 つのメニュー項目と 1 つのツール バー ボタンを表示します。ユーザーがショートカット キーを割り当てることができるのも、この項目だけです。このページでは、それでも 1 つのプラグインで複数のコマンドを提供する方法を説明します。 {{win}}

## 方法を選ぶ

| 目的 | 方法 |
| --- | --- |
| ユーザーが一覧からコマンドを選択する | 下の例のように、メニューを表示する |
| コマンドごとにボタンを表示する | [独自のツール バー](toolbar)または[カスタム バー](custom_bar)を作成する |
| コマンドごとにショートカット キーを割り当てる | 下の例のように、コマンドごとに短いマクロを用意する |
| ほぼ同じ処理をする 2 つのコマンドを用意する | キーの状態を調べる。`GetKeyState( VK_SHIFT ) < 0` の場合、ユーザーは Shift キーを押している |
| 互いに関係のないコマンドを用意する | コマンドごとに別のプラグインを作成する |

## 例

このプラグインには、3 つのコマンドがあります。ユーザーがプラグインを実行すると、メニューが表示されます。マクロからは、メニューを表示せずに各コマンドを実行できます。

クラスに次の行を追加します。最初の行は、0 を返す `UserMessage` 関数と置き換えます。

```cpp
LRESULT UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam );
bool RunCommand( HWND hwndView, int nCommand );
```

```cpp
enum {
	CMD_UPPER = 1,
	CMD_LOWER,
	CMD_DATE,
};

// どの方法でコマンドを実行しても、この関数が呼び出される。
bool CMyFrame::RunCommand( HWND hwndView, int nCommand )
{
	switch( nCommand ){
	case CMD_UPPER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_UPPER ) != FALSE;
	case CMD_LOWER:
		return Editor_ExecCommand( hwndView, EEID_MAKE_LOWER ) != FALSE;
	case CMD_DATE:
	{
		WCHAR sz[80];
		if( GetDateFormatEx( LOCALE_NAME_USER_DEFAULT, DATE_SHORTDATE, NULL, NULL, sz, _countof( sz ), NULL ) == 0 )  return false;
		Editor_InsertW( hwndView, sz );
		return true;
	}
	}
	return false;   // 不明なコマンド
}

// ユーザーがプラグインを実行すると、実行するコマンドを選択するメニューを表示する。
void CMyFrame::OnCommand( HWND hwndView )
{
	HMENU hMenu = CreatePopupMenu();
	AppendMenuW( hMenu, MF_STRING, CMD_UPPER, L"&Uppercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_LOWER, L"&Lowercase" );
	AppendMenuW( hMenu, MF_STRING, CMD_DATE, L"Insert &Date" );
	POINT pt;
	GetCursorPos( &pt );
	const int nCommand = TrackPopupMenu( hMenu, TPM_RETURNCMD | TPM_NONOTIFY, pt.x, pt.y, 0, hwndView, NULL );
	DestroyMenu( hMenu );
	if( nCommand != 0 )  RunCommand( hwndView, nCommand );
}

// マクロは、コマンドの番号を送る。
LRESULT CMyFrame::UserMessage( HWND hwndView, WPARAM wParam, LPARAM lParam )
{
	return RunCommand( hwndView, (int)wParam );
}
```

メニューは、マウス ポインターの位置に表示されます。ユーザーが主にキーでプラグインを実行する場合は、カーソルの位置に表示するほうが便利です。[ユーザーに確認や選択を求める (チュートリアル)](ask_user)を参照してください。

## コマンドごとにショートカット キーを割り当てる

1. コマンドごとに、1 行のマクロを書きます。最後の数値はコマンドの番号です。ここでは、大文字に変換する 1 を指定しています。

```javascript
editor.ExecutePlugin( "MyPlugin.dll", eePluginUserMessage, 1 );
```

2. マクロを `Uppercase.jsee` などの名前で保存し、\[マイ マクロ\] に追加します。[マクロ ファイルを実行するには](../../howto/macro/macro_run)を参照してください。
3. 構成のプロパティの [\[キーボード\] ページ](../../dlg/properties/keyboard/index)で、マクロにキーを割り当てます。

\[マイ マクロ\] のマクロは、マクロ ツール バーにもボタンとして表示されます。

プラグインをほかの人と共有する場合は、これらのマクロも一緒に配布してください。ユーザーのマクロにはコマンドの番号が書かれているため、新しいバージョンでも番号を変更しないでください。

## 関連項目

- [マクロやほかのプラグインとデータをやり取りする (チュートリアル)](messages)
- [コマンドとマクロを実行する (チュートリアル)](commands)
- [Editor\_ExecPlugin](../macro/editor_execplugin)
- [ExecutePlugin メソッド](../../macro/editor/editor_executeplugin)
