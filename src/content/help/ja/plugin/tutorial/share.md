# プラグインをほかの人と共有する (チュートリアル)

プラグインは 1 つの DLL ファイルなので、ほかの人に簡単に渡すことができます。 {{win}}

## 共有する前に

1. x64 のリリース版をビルドします。[ビルドとデバッグ (チュートリアル)](build_debug)を参照してください。
2. Visual Studio がインストールされていないコンピューター、または新しいユーザー アカウントでテストします。
3. 大きなファイル、複数のタブ、複数のウィンドウでテストします。
4. プラグインにウィンドウがある場合は、暗いテーマでもテストします。
5. バージョン番号 (`_IDS_VER`) を上げます。

EmEditor Free はプラグインを読み込まないため、使用する人には EmEditor Professional が必要です。

## インストール

ユーザーは、DLL をフォルダーにコピーし、[\[プラグインの設定\]](../../cmd/tools/customize_plug_ins)で追加します。手順については、[プラグインをインストールするには](../../howto/plugin/plugin_install)を参照してください。EmEditor はファイルをコピーしないため、DLL はそのフォルダーに置いたままにする必要があります。

独自のインストーラーでプラグインをインストールする場合は、先に EmEditor を閉じてください。EmEditor が DLL を開いたままにしているためです。

## 署名

コード署名証明書がある場合は、DLL に署名してください。Windows やウイルス対策ソフトは、署名されたファイルのほうを信頼します。

## EmEditor のバージョン

新しい関数は、古いバージョンの EmEditor では動作しません。リファレンスの多くのページでは、「バージョン」に、使用できる最初のバージョンが書かれています。新しい関数を使用する場合は、バージョンを確認してください。

次の例では、EmEditor のバージョンを表示し、26.5 以上かどうかを調べます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	const UINT nVersion = Editor_GetVersion( hwndView );   // Version 26.5.3 では 265003
	WCHAR sz[80];
	swprintf_s( sz, L"%u: %s", nVersion, nVersion >= 265000 ? L"supported" : L"not supported" );
	MessageBoxW( hwndView, sz, L"My Plug-in", MB_OK );
}
```

バージョンごとの関数の一覧は、[バージョン別の新しい関数](../versions)にあります。

## 関連項目

- [ビルドとデバッグ (チュートリアル)](build_debug)
- [複数の言語に対応する (チュートリアル)](localized)
- [サンプル プラグイン](../samples)
- [コマンド ラインからビルドする (チュートリアル)](command_line)
