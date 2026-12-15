# EE\_REG\_QUERY\_VALUE

EmEditor の設定に応じて、レジストリまたは INI ファイルから、指定する値を取得します。このメッセージを直接送るか、または [Editor\_RegQueryValue インライン関数](../macro/editor_regqueryvalue) を使うことができます。

```cpp
EE_REG_QUERY_VALUE
wParam = 0;
(REG_QUERY_VALUE_INFO*)lParam = pRegQueryValueInfo;
```

## パラメーター

`pRegQueryValueInfo`

[REG\_QUERY\_VALUE\_INFO 構造体](../structure/reg_query_value_info) へのポインター。`cbSize` フィールドは sizeof(REG\_QUERY\_VALUE\_INFO) である必要があります。そうでない場合、このメッセージは何もせず 0 を返します。

## 戻り値

成功すると ERROR\_SUCCESS を返します。失敗すると Winerror.h で定義された 0 でないエラーコードを返します。

## バージョン

EmEditor Version 7.00 以上で利用できます。
