# AUTOFILL\_INFO

[EE\_AUTOFILL](../message/ee_autofill) メッセージで使用します。

```cpp
typedef struct _AUTOFILL_INFO {
	UINT cbSize;
	POINT_PTR ptSrcCellStart;
	POINT_PTR ptSrcCellEnd;
	POINT_PTR ptDestCellStart;
	POINT_PTR ptDestCellEnd;
	DWORD dwFlags;
	INT64 nIncrement;
} AUTOFILL_INFO;
```

## フィールド

`cbSize`

このデータ構造体のサイズ (バイト単位)。 [EE\_AUTOFILL](../message/ee_autofill) メッセージを送る前にこのメンバーを sizeof( AUTOFILL\_INFO ) に設定します。

`ptSrcCellStart`

元の範囲の最初のセルを指定します。`x` メンバーは 0 を基底とする列のインデックス、`y` メンバーは 0 を基底とする論理行の番号です。他の 3 つの位置も同じ方法で指定します。

`ptSrcCellEnd`

元の範囲の最後のセルを指定します。

`ptDestCellStart`

目標の範囲の最初のセルを指定します。目標の範囲は、垂直方向に入力する場合は元の範囲と同じ列、水平方向に入力する場合は元の範囲と同じ行である必要があります。そうでない場合、メッセージは失敗し、E\_INVALIDARG を返します。

`ptDestCellEnd`

目標の範囲の最後のセルを指定します。

`dwFlags`

次の値の組み合わせを指定します。

| 値 | 説明 |
| --- | --- |
| FLAG\_FILL\_DEFAULT | EmEditor が目標のセルに入力する値を決定します。 |
| FLAG\_FILL\_COPY | ソース範囲からターゲット範囲に値をコピーし、必要に応じて繰り返します。 |
| FLAG\_FILL\_SERIES | ソース範囲の値をターゲット範囲に連続データとして適用します。 |
| FLAG\_FILL\_FLASH | フラッシュ フィルの動作を実行します。つまり、検出されたパターンに基づいて、ソース範囲の値をターゲット範囲に適用します。このフラグは垂直方向にのみ適用されます。 |
| FLAG\_FILL\_DONT\_OVERWRITE | オートフィルの動作はターゲット範囲にある既存のセルを上書きしないこととします。これは FLAG\_FILL\_FLASH と共に使用することはできません。 |
| FLAG\_FILL\_REPEAT | オートフィルの動作は最終行まで空でないセルの値を使用して繰り返されます。これは FLAG\_FILL\_FLASH と共に使用することはできません。 |
| FLAG\_FILL\_EXPAND\_SELECTION | オートフィルの動作の後、入力先のセルを選択します。 |

`nIncrement`

元のセルの範囲に 1 つのセルのみが指定されていて、 `dwFlags` フィールドに FLAG\_FILL\_SERIES が指定されている場合、連番の増加数を指定します。

## バージョン

Version 17.5 以上で利用できます。
