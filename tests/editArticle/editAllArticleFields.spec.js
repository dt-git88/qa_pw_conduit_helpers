import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';

let viewArticlePage;
let editArticlePage;
let article;

test.beforeEach(async ({ page }) => {
  viewArticlePage = new ViewArticlePage(page);
  editArticlePage = new EditArticlePage(page);
  article = generateNewArticleData();

  await signUpUser(page, generateNewUserData());
  await createNewArticle(page, article);
});

test('Edit the title, description and text at once', async () => {
  const newArticle = generateNewArticleData();

  await viewArticlePage.clickEditArticleButton();
  await editArticlePage.assertTitleFieldHasValue(article.title);
  await editArticlePage.fillTitleField(newArticle.title);
  await editArticlePage.fillDescriptionField(newArticle.description);
  await editArticlePage.fillTextField(newArticle.text);
  await editArticlePage.clickUpdateArticleButton();
  await viewArticlePage.reloadArticlePage();

  await viewArticlePage.assertArticleTitleIsVisible(newArticle.title);
  await viewArticlePage.assertArticleTextIsVisible(newArticle.text);
});
