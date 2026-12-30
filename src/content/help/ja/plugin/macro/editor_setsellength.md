# Editor\_SetSelLength

選択テキストの長さを設定します。このインライン関数を使うか、または [EE\_SET\_SEL\_LENGTH メッセージ](../message/ee_set_sel_length) を直接送ることができます。

```cpp
void Editor_SetSelLength( HWND hwnd, UINT_PTR nLen );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`nLen`

選択テキストの長さを文字単位で指定します。CR+LF は 2 文字と数えます。新しい選択範囲は、現在の選択範囲の開始位置から始まります。何も選択されていない場合は、カーソル位置から始まります。このパラメーターが 0 の場合は、選択を解除し、カーソルを選択範囲の開始位置に移動します。カーソルは新しい選択範囲の開始位置に残りますが、高速ビュー モードでは終了位置に移動します。

## 戻り値

戻り値は利用されません。

## 例

次の例では、選択範囲の先頭から 5 文字を選択します。

```cpp
void CMyFrame::OnCommand( HWND hwndView )
{
	Editor_SetSelLength( hwndView, 5 );
}
```

このコードは、[最初のプラグインを作成する (チュートリアル)](../tutorial/first_plugin)の `MyPlugin.cpp` にある同じ名前の関数と置き換えて使用します。
