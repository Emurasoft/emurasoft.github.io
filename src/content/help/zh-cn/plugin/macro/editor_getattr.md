# Editor\_GetAttr

在指定位置检索配置与属性。你能直接用该内联函数或明确地发送 [EE\_GET\_ATTR](../message/ee_get_attr)
消息。

```cpp
BOOL Editor_GetAttr( HWND hwnd, ATTR_INFO* pAI );
```

## 参数

`hwnd`

指定 EmEditor 视图或框架的窗口句柄。

`pAI`

指针指向 [ATTR\_INFO](../structure/attr_info) 结构。

## 返回值

返回值是 TRUE 如果成功，或 FALSE 如果不成功。

## 支持版本

支持 EmEditor 9.00 或之后的版本。
