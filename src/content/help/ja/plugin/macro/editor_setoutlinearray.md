# Editor\_SetOutlineArray

指定する複数行のアウトラインのレベルを設定します。このインライン関数を使うか、または
[EE\_SET\_OUTLINE\_ARRAY](../message/ee_set_outline_array) メッセージを直接送ることができます。

```cpp
BOOL Editor_SetOutlineArray( HWND hwnd, INT_PTR nStartLine, INT_PTR nCount, BYTE* pLevelData );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nStartLine`

アウトラインのレベルの設定を開始する論理行を指定します。文書の最初の行は 0 です。

`nCount`

複数行の行数を指定します。

`pLevelData`

アウトライン レベルを指定する BYTE の配列を指定します。最初のレベルは 0、最大のレベルは 31 です。

## 戻り値

変更が無い場合には FALSE が返されます。それ以外では TRUE が返されます。ディスク モードで開かれた文書 (EI\_IS\_LARGE\_DOC が TRUE を返す文書) と、高速ビュー モードの文書は変更されません。

EmEditor のアウトライン バーまたはアウトライン ガイドが開いている場合は、EmEditor が自動的にレベルを計算し、設定したレベルを置き換えます。

## 例

次の例では、最初の 4 行のアウトラインのレベルを一度に設定します。1 行目と 3 行目を折りたたむことができます。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	BYTE aLevels[] = { 0, 1, 0, 1 };
	Editor_SetOutlineArray( hwndView, 0, _countof( aLevels ), aLevels );
	Editor_ShowOutline( hwndView, SHOW_OUTLINE_SHOW );   // displays the new levels
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。

## バージョン

Version 13 以上で利用できます。
