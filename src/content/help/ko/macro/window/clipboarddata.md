# clipboardData 속성 (Window 개체)

[`clipboardData` 개체](../clipboarddata/index)를 반환합니다.

### \[JavaScript\]

```javascript
clip = clipboardData;
```

### \[VBScript\]

```vbscript
Set clip = clipboardData
```

## 예시

### \[JavaScript\]

다음 예시는 문서의 경로를 클립보드에 복사합니다.

```javascript
clipboardData.setData( "text", document.FullName );
```

## 버전

EmEditor Professional 버전 5.00 이상에서 지원됩니다.
