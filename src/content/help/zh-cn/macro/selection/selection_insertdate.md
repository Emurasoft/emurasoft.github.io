# InsertDate 方法 (Selection 对象)

插入当前时间和日期。

### \[JavaScript\]

```javascript
document.selection.InsertDate( nFlags );
```

### \[VBScript\]

```vbscript
document.selection.InsertDate nFlags
```

## 参数

`nFlags`

指定下列值之一:

|     |     |
| --- | --- |
| eeDateTimeDate | 指定时间，后跟一个空格，然后日期。 |
| eeDateDateTime | 指定日期，后跟一个空格，然后时间。 |

## 备注

用于时间与日期的格式能在自定义对话框的 [**格式** 页面](../../dlg/customize/format/index) 中配置。如果勾选了 **使用系统格式** 复选框，则使用在 Windows 中配置的格式。

## 示例

### \[JavaScript\]

下面的示例插入日期和时间。

```javascript
document.selection.InsertDate( eeDateDateTime );
```

## 版本

支持 EmEditor 4.00 或之后的版本。
