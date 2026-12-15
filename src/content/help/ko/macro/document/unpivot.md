# Unpivot 메서드 (Document 개체)

CSV 데이터를 평면화하여 열을 행으로 변환합니다.

### \[JavaScript\]

```javascript
document.Unpivot( strSelect, strAttrLabel, strValueLabel, nFooter );
```

### \[VBScript\]

```vbscript
document.Unpivot strSelect, strAttrLabel, strValueLabel, nFooter
```

## 매개 변수

`strSelect`

피벗 해제할 열을 선택하는 문자열을 지정합니다. 예를 들면 "2-5", "3-", "1,3,5"입니다. 이 매개 변수가 비어 있거나 생략되면 "2-"로 간주됩니다.

`strAttrLabel`

만들어질 특성 열의 제목 레이블을 지정합니다.

`strValueLabel`

만들어질 값 열의 제목 레이블을 지정합니다.

`nFooter`

바닥글의 행 수를 지정합니다. 바닥글 행은 변환되지 않습니다.

## 예시

첫 번째 열을 제외한 모든 열을 피벗 해제합니다. 마지막 한 행은 무시됩니다.

### \[JavaScript\]

```javascript
document.Unpivot( "2-", "Attribute", "Value", 1 );
```

### \[VBScript\]

```vbscript
document.Unpivot( "2-", "Attribute", "Value", 1 )
```

## 버전

EmEditor Professional 버전 21.4 이상에서 지원됩니다.
