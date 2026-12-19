# 사전 명령

## 요약

맞춤법 검사에 사용할 이 사전을 선택합니다 (여러 항목).

## 설명

맞춤법 검사에 사용할 이 사전을 선택합니다. Windows용 EmEditor에는 미국 영어 사전이 포함되어 있습니다. 추가 사전은 [OpenOffice.org wiki](https://wiki.openoffice.org/wiki/Dictionaries)에서 다운로드할 수 있습니다.

### 사전을 추가하려면

사전의 `.dic` 파일과 `.aff` 파일은 `de_DE.dic`과 `de_DE.aff`처럼 이름이 같아야 합니다. 복사할 위치는 EmEditor 버전에 따라 다릅니다.

- **이전 설치 프로그램(MSI) 버전과 휴대용 버전**: EmEditor 폴더의 **Dictionaries** 하위 폴더에 파일을 복사하십시오. 이전 설치 프로그램의 경우 보통 `%LOCALAPPDATA%\Programs\EmEditor\Dictionaries`입니다.
- **스토어 버전과 MSIX 버전**: 설치 폴더는 Windows가 보호하므로 별도의 폴더를 사용하십시오.
  1. `C:\Dictionaries`와 같은 폴더를 만들고 파일을 복사하십시오.
  2. **도구** 메뉴에서 **사용자 지정**을 선택하고 **편집** 페이지를 선택하십시오.
  3. **맞춤법 사전 폴더** 텍스트 상자에 폴더를 지정하고 **OK**를 클릭하십시오.

다른 버전에서도 별도의 폴더를 사용할 수 있습니다. 이때 EmEditor는 이 폴더의 사전만 사용합니다. 포함된 미국 영어 사전도 필요하면 그 파일도 이 폴더에 복사하십시오. 포함된 사전으로 되돌리려면 텍스트 상자를 비우십시오. [**편집** 페이지](../../dlg/customize/edit/index)를 참조하십시오.

## 실행하는 방법

- 기본 메뉴: **편집** \> **맞춤법** \> **사전** \> **(사전)**
- [모든 명령](../tools/all_commands): **편집** \> **맞춤법** \> **사전** \> **(사전)**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_SELECT_DICTIONARY through EEID_SELECT_DICTIONARY + 255 (from 22016 through 22016 + 255)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(22016 + i);  // i is an integer from 0 through 255
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 22016 + i  ' i is an integer from 0 through 255
```
