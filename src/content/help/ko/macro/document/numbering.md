# Numbering 메서드 (Document 개체)

커서 위치 또는 세로 선택 영역에 번호를 삽입합니다.

### \[JavaScript\]

```javascript
document.Numbering( strFirst, strInc, nMaxLines [, nFlags ] );
```

### \[VBScript\]

```vbscript
document.Numbering strFirst, strInc, nMaxLines [, nFlags ]
```

## 매개 변수

`strFirst`

첫 줄에 삽입할 초기 값 또는 문자를 지정합니다. `nFlags` 매개 변수에 `eeNumOther`를 지정하지 않으면 이 텍스트에 숫자가 아닌 접두사나 접미사를 포함할 수 있습니다.

`strInc`

증가값을 10진수 표기로 지정합니다. 첫 번째 줄과 두 번째 줄 사이의 값의 변화량입니다.

`nMaxLines`

줄 수를 10진수 표기로 지정합니다.

`nFlags`

다음 값의 조합을 지정할 수 있습니다. 0을 지정하거나 생략하면 이 메서드는 10진수 표기로 번호를 삽입합니다.

| 값 | 의미 |
| --- | --- |
| eeNumCapitalLetters | 16진수 값을 대문자로 삽입합니다. |
| eeNumSkipEmptyLines | 세로 선택 모드 또는 다중 선택 모드에서 빈 줄에는 번호를 매기지 않고 빈 줄 이후에도 번호 매기기를 계속합니다. |
| eeNumRestartNumEmpty | 세로 선택 모드 또는 다중 선택 모드에서 빈 줄 이후에는 첫 번째 값부터 번호 매기기를 다시 시작합니다. |
| eeNumRestartNumDiscontinuous | 다중 선택 모드에서 연속되지 않는 줄에서는 첫 번째 값부터 번호 매기기를 다시 시작합니다. |
| eeNumHexadecimal | 16진수 표기로 숫자를 삽입합니다. |
| eeNumOctal | 8진수 표기로 숫자를 삽입합니다. |
| eeNumBinary | 2진수 표기로 숫자를 삽입합니다. |
| eeNumOther | 숫자 대신 문자를 삽입합니다. 이 옵션은 `strFirst` 매개 변수에 지정한 문자부터 시작하여 `strInc` 매개 변수에 지정한 유니코드 값의 증가값을 사용해 연속된 문자를 삽입합니다. 각 줄에는 한 문자만 삽입할 수 있습니다. |

## 예시

### \[JavaScript\]

다음 예시는 001부터 003까지의 번호가 있는 세 줄을 삽입합니다.

```javascript
document.selection.StartOfDocument();
document.Numbering( "001", "1", 3 );
```

## 버전

버전 19.1 이상에서 지원됩니다.
