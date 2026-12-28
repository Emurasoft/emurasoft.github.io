# OutputBar 속성 (Window 개체)

[OutputBar 개체](../output_bar/index)를 반환합니다.

### \[JavaScript\]

```javascript
outbar = OutputBar;
```

### \[VBScript\]

```vbscript
Set outbar = OutputBar
```

## 예시

### \[JavaScript\]

다음 예시는 출력 모음을 표시하고 출력 모음에 한 줄을 씁니다.

```javascript
OutputBar.Visible = true;
OutputBar.writeln( document.FullName );
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
