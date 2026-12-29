# INFO\_EX\_DATA

[EE\_INFO\_EX メッセージ](../message/ee_info_ex) で使用します。

```cpp
typedef struct _INFO_EX_DATA {
	UINT cbSize;
	UINT nCmd;
	HEEDOC hDoc;
	LPARAM lParam;
} INFO_EX_DATA;
```

## フィールド

`cbSize`

sizeof( INFO\_EX\_DATA ) を指定します。

`nCmd`

取得または設定する情報の種類を指定します。指定できるコマンドの一覧は、 [EE\_INFO メッセージ](../message/ee_info) を参照してください。

`hDoc`

操作対象のドキュメントへのハンドルを指定します。NULL を指定すると、現在アクティブなドキュメントが操作対象になります。 `nCmd` によっては、このフィールドは使用されないこともあります。ドキュメントは、フレーム ウィンドウでまだ開かれている必要があります。

`lParam`

`nCmd` によって意味が異なります。

## バージョン

EmEditor Professional Version 21.8 以上で利用できます。
