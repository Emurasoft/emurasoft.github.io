# Size 속성 (FontItem 개체)

글꼴 크기를 포인트 단위로 지정합니다. 10.5와 같이 0.5포인트 단위도 사용할 수 있습니다.

### \[JavaScript\]

```javascript
n = item.Size;
item.Size = n;
```

### \[VBScript\]

```vbscript
n = item.Size
item.Size = n
```

## 예시

### \[JavaScript\]

다음 예시는 일반 글꼴을 2포인트 크게 합니다.

```javascript
cfg = document.Config;
ft = cfg.Font.DisplayList.Item( eeFontNormal );
ft.Size = ft.Size + 2;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
