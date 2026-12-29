# EE\_MANAGE\_DUPLICATES

删除重复行或为重复行添加书签。你可以明确地发送该消息或用 [Editor\_ManageDuplicates](../macro/editor_manageduplicates) 内联函数。

```cpp
EE_MANAGE_DUPLICATES
wParam = 0;
lParam = (LPARAM) (MANAGE_DUPLICATES_INFO*) pManageDuplicatesInfo;
```

## 参数

`pManageDuplicatesInfo`

指向 [MANAGE\_DUPLICATES\_INFO](../structure/manage_duplicates_info) 结构。

## 返回值

返回 HRESULT 值。0 或正值表示成功，负值表示失败。如果没有更改任何内容，例如因为文档正在应用筛选器，返回值为 S\_FALSE。在快速查看模式下，如果指定了 MANAGE\_DUPLIDATES\_INSPECT\_SEL\_ONLY，或者要删除行但未启用编辑，返回值为 E\_NOTIMPL。

## 版本

支持 EmEditor Professional Version 16.4 或之后的版本。
