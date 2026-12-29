# Configs 속성 (Editor 개체)

[`Configs` 컬렉션](../configs/index)을 검색합니다.

### \[JavaScript\]

```javascript
cfgs = editor.Configs;
```

### \[VBScript\]

```vbscript
Set cfgs = editor.Configs
```

## 예시

### \[JavaScript\]

다음 예시는 모든 구성의 이름을 출력 모음에 표시합니다.

```javascript
OutputBar.Visible = true;
cfgs = editor.Configs;
for( i = 1; i <= cfgs.Count; i++ ) {
	OutputBar.writeln( cfgs.Item( i ).Name );
}
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
