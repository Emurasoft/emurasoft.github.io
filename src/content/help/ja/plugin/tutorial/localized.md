# 複数の言語に対応する (チュートリアル)

EmEditor は、メニューを多くの言語で表示できます。プラグインも同じように対応できます。文字列は、言語ごとに 1 つずつ用意した小さな DLL ファイルに入れます。 {{win}}

## フォルダー

EmEditor は、言語の番号をフォルダーの名前として使用します。たとえば、英語は 1033、日本語は 1041 です。

```
MyPlugin.dll
mui\1033\MyPlugin_loc.dll
mui\1041\MyPlugin_loc.dll
```

ファイルの名前は、プラグインの名前に `_loc.dll` を付けたものにする必要があります。EmEditor の言語のフォルダーがない場合、フレームワークは英語を使用します。

## リソース DLL

言語ごとに、文字列とダイアログ ボックスのリソース ファイルだけを含むプロジェクトを作成します。**リンカー > 詳細設定 > エントリ ポイントなし** を **はい (/NOENTRY)** に設定します。番号はすべての言語で同じにする必要があるため、すべてのプロジェクトで 1 つの `resource.h` を使用してください。画像は、プラグイン本体に残します。

## プラグイン

クラスの次の定数を変更します。

```cpp
		_USE_LOC_DLL = LOC_USE_LOC_DLL,
```

文字列は、`EEGetLocaleInstanceHandle` 関数を使用して読み込みます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR sz[200];
	LoadStringW( EEGetLocaleInstanceHandle(), IDS_HELLO, sz, _countof( sz ) );
	Editor_InsertW( hwndView, sz );
}
```

[プロパティのダイアログ ボックスを作成する (チュートリアル)](dialog)と同じように、ダイアログ ボックスにも同じハンドルを使用します。プラグインの名前、メニューの文字列、ツール チップは、言語の DLL から自動的に読み込まれます。`_IDS_NAME` と `_IDS_VER` の文字列は、プラグイン本体にも残してください。プラグインがオフの間、\[プラグインの設定\] ダイアログ ボックスは、これらの文字列をプラグイン本体から読み込みます。

## ユーザーが言語を変更した時

EmEditor は、`UI_CHANGED_LANGUAGE` を指定して `EVENT_UI_CHANGED` を送ります。フレームワークは、作成したクラスの `OnEvents` を呼び出す前に、新しい DLL を読み込みます。バーが開いている場合は、ここでバーの文字列を変更してください。

## 関連項目

- [名前、アイコン、メニューの文字列を設定する (チュートリアル)](appearance)
- [イベント](../event/index)
- [\[言語のカスタマイズ\] コマンド](../../cmd/tools/customize_lang)
