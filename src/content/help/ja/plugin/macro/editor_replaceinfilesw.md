# Editor\_ReplaceInFilesW

指定するパスの複数のファイル内の Unicode 文字列を置換します。このインライン関数は使用されなくなります。新しいプラグインは、 [Editor\_ReplaceInFiles インライン関数](editor_replaceinfiles) を使用してください。このインライン関数を使うか、または
[EE\_REPLACE\_IN\_FILESW メッセージ](../message/ee_replace_in_filesw) を直接送ることができます。

```cpp
BOOL Editor_ReplaceInFilesW( HWND hwnd, GREP_INFOW* pGrepInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pGrepInfo`

[GREP\_INFOW 構造体](../structure/grep_infow) へのポインターを指定します。

## 戻り値

成功すると TRUE を返します。ユーザーが処理を中止した場合、またはエラーが発生した場合は FALSE を返します。

## バージョン

EmEditor Professional v4.02 以上で利用できます。
