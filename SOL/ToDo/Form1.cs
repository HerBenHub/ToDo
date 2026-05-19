namespace ToDo
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();

        }

        private void Form1_Load(object sender, EventArgs e)
        {

        }

        private void button1_Click(object sender, EventArgs e)
        {
            var data = new Db();
            dataGridView1.DataSource = data.GetAll();


        }

        private void dataGridView1_SelectionChanged(object sender, EventArgs e)
        {
            if (dataGridView1.CurrentRow?.DataBoundItem is Event ev && ev.Organizer != null)
                label1.Text = ev.Organizer.Id.ToString();
            else
                label1.Text = "";
        }
    }
}
