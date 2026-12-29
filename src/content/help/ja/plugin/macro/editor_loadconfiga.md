# Editor\_LoadConfigA

ANSI文字列で指定する構成を読み直します。このインライン関数を使うか、または [EE\_LOAD\_CONFIGA メッセージ](../message/ee_load_configa) を直接送ることができます。

`WriteProfileBinary` で構成のプロパティを変更した後に呼び出してください。EmEditor のすべてのウィンドウに新しい設定が反映されます。例については、[EmEditor の設定を取得、変更する (チュートリアル)](../tutorial/editor_settings)を参照してください。

```cpp
BOOL Editor_LoadConfigA( HWND hwnd, LPCSTR szConfigName );
```

## パラメーター

`hwnd`

EmEditor ビューまたはフレームのウィンドウ ハンドルを指定します。

`szConfigName`

構成の名前を指定します。

## 戻り値

指定した構成が存在する場合は TRUE を返します。そうでなければ FALSE を返します。
