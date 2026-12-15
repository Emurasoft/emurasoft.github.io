# Add 方法 (KeyboardList 集合)

添加一个项目。

### \[JavaScript\]

```javascript
list.Add( nKey, nFlags, nCommand );
```

### \[VBScript\]

```vbscript
list.Add nKey, nFlags, nCommand
```

## 参数

`nKey`

指定要添加的项目的按键。

`nFlags`

指定一个下列值的组合。

|     |     |
| --- | --- |
| eeVirtualKey | 指定对象的 Key 成员是一个虚拟键代码。如果这个标志没有指定，那么对象的 Key 成员被假定为指定一个字符代码。 |
| eeShift | 指定按下加速键时必须同时按下 SHIFT 键。 |
| eeCtrl | 指定按下加速键时必须同时按下 CTRL 键。 |
| eeAlt | 指定按下加速键时必须同时按下 ALT 键。 |

`nCommand`

指定要添加的项目的命令 ID。

## 备注

如果已存在具有相同按键和标志的项目，此方法会更改该项目的命令，而不是添加项目。

## 版本

支持 EmEditor 7.00 或之后的版本。
