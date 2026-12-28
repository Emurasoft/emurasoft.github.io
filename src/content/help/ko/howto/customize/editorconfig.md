# 프로젝트의 설정을 사용하려면(EditorConfig)

프로젝트에는 이름이 `.editorconfig`인 파일이 있을 수 있습니다. 이 파일은 들여쓰기와 같은 설정을 정의하여 프로젝트에 참여하는 모든 사람이 같은 설정을 사용하게 합니다. EmEditor는 이 파일을 자동으로 읽습니다. {{pro}}

예를 들어 다음 파일은 모든 파일의 들여쓰기를 공백 4개로 설정하고, Makefile에는 탭을 사용하도록 설정합니다.

```ini
root = true

[*]
indent_style = space
indent_size = 4
charset = utf-8
trim_trailing_whitespace = true

[Makefile]
indent_style = tab
```

1. 프로젝트의 최상위 폴더에 이름이 `.editorconfig`인 파일을 만듭니다.
2. 설정을 입력하고 파일을 저장합니다.
3. 프로젝트의 파일을 엽니다.

EmEditor가 `.editorconfig` 파일을 사용할 때는 알림이 표시됩니다. 이 파일의 설정은 구성의 설정보다 우선합니다.

Mac에서는 EmEditor가 폴더를 읽으려면 사용자의 허용이 필요합니다. **파일** 메뉴에서 **이 폴더의 .editorconfig 허용**을 선택합니다.

## 이 기능을 끄려면

1. **도구** 메뉴에서 [**사용자 지정**](../../cmd/tools/common_settings)을 선택하고 [**편집** 페이지](../../dlg/customize/edit/index)를 엽니다.
2. **.editorconfig 사용**을 선택 취소하고 **확인**을 클릭합니다.

## 참조

- [EditorConfig](https://editorconfig.org/)
- [들여쓰기를 변경하려면](../edit/edit_tab)
- [파일의 인코딩을 변경하려면](../file/file_encoding)
