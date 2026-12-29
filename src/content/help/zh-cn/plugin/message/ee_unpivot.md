# EE\_UNPIVOT

通过平展 CSV 数据将列转换为行。你能明确地发送该消息或用 [Editor\_Unpivot](../macro/editor_unpivot) 内联函数。

```cpp
EE_UNPIVOT
wParam = (WPARAM)(UNPIVOT_INFO*)pInfo;
lParam = 0;
```

## 参数

`pInfo`

指定指针指向 [UNPIVOT\_INFO](../structure/unpivot_info) 结构。

## 返回值

如果失败，则返回值为负值。

在 26.5.3 及更早的版本中，只要参数有效，即使转换本身失败，返回值也是 S\_OK。

在快速查看模式下，返回值为 E\_NOTIMPL。

## 支持版本

支持 EmEditor Professional 21.4 或之后的版本。
