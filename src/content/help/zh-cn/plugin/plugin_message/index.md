# 插件消息

| 消息 | 说明 |
| --- | --- |
| [EP\_DISABLE\_AUTO\_COMPLETE](ep_disable_auto_complete) | 查询是否应该停用括号/引号自动完成功能。 |
| [EP\_GET\_BITMAP](ep_get_bitmap) | 检索显示在工具栏上的插件的位图资源 ID，包括各种大小和颜色深度。 |
| [EP\_GET\_INFO](ep_get_info) | 检索有关插件的信息。 |
| [EP\_GET\_MASK](ep_get_mask) | 检索工具栏上插件按钮的遮罩颜色。 |
| [EP\_GET\_MENU\_TEXT](ep_get_menu_text) | 检索插件菜单条目文本。 |
| [EP\_GET\_NAME](ep_get_name) | 检索插件名称。 |
| [EP\_GET\_STATUS\_MESSAGE](ep_get_status_message) | 检索与工具栏提示文本合并的状态栏文本。 |
| [EP\_GET\_VERSION](ep_get_version) | 检索插件版本。 |
| [EP\_QUERY\_PROPERTIES](ep_query_properties) | 查询属性是否可用。 |
| [EP\_QUERY\_UNINSTALL](ep_query_uninstall) | 查询插件是否可以被卸载。 |
| [EP\_SET\_PROPERTIES](ep_set_properties) | 请求插件显示属性。 |
| [EP\_SET\_UNINSTALL](ep_set_uninstall) | 卸载插件。 |
| [EP\_PRE\_TRANSLATE\_MSG](ep_pre_translate_msg) | 在每个 Windows 消息被转换之前调用。 |
| [EP\_USE\_DROPPED\_FILES](ep_use_dropped_files) | 查询插件是否要使用被拖放的文件。 |
| [EP\_USER\_MSG](ep_user_msg) | 向插件发送用户定义的消息。 |
| [EP\_SYNC\_NOW](ep_sync_now) | 如果支持同步功能，则指示插件立即同步。 |

EmEditor 会将这些消息发送给插件导出的 [PlugInProc 函数](../exports/index)。

这些常数在头文件 (plugin.h) 中被定义。

```{toctree}
:maxdepth: 1
:hidden:
ep_disable_auto_complete
ep_get_bitmap
ep_get_info
ep_get_mask
ep_get_menu_text
ep_get_name
ep_get_status_message
ep_get_version
ep_pre_translate_msg
ep_query_properties
ep_query_uninstall
ep_set_properties
ep_set_uninstall
ep_sync_now
ep_use_dropped_files
ep_user_msg
```
