import torch
import torch.nn as nn
import torch.optim as optim

# 1. Define Architecture: Simple 2-layer network
class TinyModel(nn.Module):
    def __init__(self):
        super().__init__()
        self.hidden = nn.Linear(10, 5) # 10 inputs, 5 hidden neurons
        self.output = nn.Linear(5, 1)  # 5 hidden, 1 output
        self.relu = nn.ReLU()

    def forward(self, x):
        x = self.relu(self.hidden(x))
        return torch.sigmoid(self.output(x))

# 2. Setup Tools
model = TinyModel()
loss_fn = nn.BCELoss() # Binary Cross Entropy for yes/no tasks
optimizer = optim.Adam(model.parameters(), lr=0.01)

# 3. Dummy Training Loop
for epoch in range(100):
    # (Input data 'x' and labels 'y' would go here)
    optimizer.zero_grad()
    # model(x) -> loss_fn -> loss.backward() -> optimizer.step()
