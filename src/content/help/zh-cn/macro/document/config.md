# Config 属性 (Document 对象)

检索 [`Config` 对象](../config/index)。

### \[JavaScript\]

```javascript
cfg = document.Config;
```

### \[VBScript\]

```vbscript
Set cfg = document.Config
```

## 备注

此属性检索活动文档的配置。

## 示例

### \[JavaScript\]

下面的示例将当前配置的制表符大小设置为 4，并保存该配置。

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Save();
```

## 版本

支持 EmEditor 7.00 或之后的版本。
