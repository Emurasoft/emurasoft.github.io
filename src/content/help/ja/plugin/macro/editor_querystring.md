# Editor\_QueryString

指定するコマンドに関連する文字列を取得します。このインライン関数を使うか、または
[EE\_QUERY\_STRING メッセージ](../message/ee_query_string) を直接送ることができます。

```cpp
BOOL Editor_QueryString( HWND hwnd, UINT nCmdID, LPWSTR psz, BOOL bShortTitle = FALSE );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nCmdID`

文字列を取得したいコマンドを整数の ID で指定します。次のコマンドを使用することができます。外部ツール、最近閉じたファイル、ピン留めされたファイルとフォルダー、お気に入り、マーカー、クリップボード履歴など、その他のコマンドの一覧からも文字列を取得できます。詳しくは、 [コマンド リファレンス](../../cmd/index) を参照してください。

| nID | コマンド名 | 戻り値 |
| --- | --- | --- |
| 4609 から 4609 + 63 まで | [最近使ったファイルの一覧](../../cmd/file/file_mru_file1) | ファイルのパスと名前 |
| 4864 から 4864 + 63 まで | [最近使ったファイルの挿入用一覧](../../cmd/insert/file_mru_insert1) | ファイルのパスと名前 |
| 4992 から 4992 + 63 まで | [最近使ったフォルダーの一覧](../../cmd/file/file_mru_folder1) | ファイルのパスと名前 |
| 5376 から 5376 + 255 まで | [文書の一覧](../../cmd/window/window_menu) | ウィンドウ タイトル |
| 5632 から 5632 + 255 まで | [プラグインの一覧](../../cmd/tools/plug_in1) | プラグインのファイル名 |
| 6656 から 6656 + 255 まで | [読み直しエンコードの一覧](../../cmd/file/file_reload_defined) | エンコード名 |
| 7680 から 7680 + 255 まで | [保存エンコードの一覧](../../cmd/file/file_save_defined) | エンコード名 |
| 9216 から 9216 + 1023 まで | [マイ マクロの一覧](../../cmd/macros/macro1) | マクロのパスと名前 |

表には、長いバージョンを示しています。短いバージョンは、プラグインの名前、マクロのタイトル、またはパスを除いたファイル名です。

`bShortTitle`

特定のコマンドにおいて短いバージョンの文字列が必要かどうかを指定します。

`psz`

文字列を取得するバッファーを指定します。バッファーは少なくとも MAX\_PATH 文字の大きさが必要です。

## 戻り値

コマンド ID が正しければ 0 以外を返します。それ以外の場合 0 を返します。

## 例

次の例では、最後に開いたファイルを表示します。`EEID_FILE_MRU_FILE1` は、最近使ったファイルの一覧の最初のコマンドです。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	WCHAR szPath[MAX_PATH] = { 0 };
	if( Editor_QueryString( hwndView, EEID_FILE_MRU_FILE1, szPath ) && szPath[0] ){
		MessageBoxW( hwndView, szPath, L"My Plug-in", MB_OK );
	}
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

EmEditor Professional Version 7.00 以上で利用できます。
