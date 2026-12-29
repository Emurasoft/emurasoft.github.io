# EE\_LOAD\_CONFIGW

Unicode文字列で指定する構成を読み直します。このメッセージを直接送るか、または [Editor\_LoadConfigW インライン関数](../macro/editor_loadconfigw) を使うことができます。

`WriteProfileBinary` で構成のプロパティを変更した後に呼び出してください。EmEditor のすべてのウィンドウに新しい設定が反映されます。例については、[EmEditor の設定を取得、変更する (チュートリアル)](../tutorial/editor_settings)を参照してください。

```cpp
EE_LOAD_CONFIGW
wParam = 0;
lParam = (LPARAM) (LPCWSTR) szConfigName;
```

## パラメーター

`szConfigName`

構成の名前を指定します。

## 戻り値

構成が存在して読み直された場合は TRUE を、構成が存在しない場合は FALSE を返します。
