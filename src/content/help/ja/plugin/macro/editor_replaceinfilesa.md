# Editor\_ReplaceInFilesA

指定するパスの複数のファイル内の ANSI 文字列を置換します。このインライン関数を使うか、または
[EE\_REPLACE\_IN\_FILESA メッセージ](../message/ee_replace_in_filesa) を直接送ることができます。

```cpp
BOOL Editor_ReplaceInFilesA( HWND hwnd, GREP_INFOA* pGrepInfo );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウハンドルを指定します。

`pGrepInfo`

[GREP\_INFOA 構造体](../structure/grep_infoa) へのポインターを指定します。

## 戻り値

成功すると TRUE を返します。ユーザーが処理を中止した場合、またはエラーが発生した場合は FALSE を返します。

## バージョン

EmEditor Professional v4.02 以上で利用できます。
